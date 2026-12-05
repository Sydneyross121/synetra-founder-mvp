# Phase 0 security, backup, and rollback runbook

## Scope and current boundary

Phase 0 preserves the existing Supabase-backed authentication, private resource
storage, and module-aware upload workflow. It does not add course authoring,
AI generation, assignments, completion records, or production employee data.

Production authentication must fail closed when Supabase browser-safe
configuration is absent. After authentication, the application resolves the
user's membership from `organization_memberships`. Accounts without a Synetra
membership do not enter the application. The educator route permits only
`owner`, `admin`, and the future `educator` permission role. The current
database enum supports `owner`, `admin`, and `learner`; adding distinct
educator, manager, and representative permission roles requires a reviewed
migration in a later phase.

## Data restrictions

- Synthetic or public educational material only.
- No PHI or patient-identifiable information.
- No confidential employer information.
- No actual employee records.
- Private Storage only; access through RLS and short-lived signed URLs.
- Never place database passwords, service-role keys, AI keys, or provider
  credentials in `VITE_*` variables.

## Pre-change backup procedure

1. Record the application commit, migration head, Supabase project, and Vercel
   deployment identifier in the change record.
2. Create a dedicated Git branch before editing and commit any existing work as
   a clearly labeled checkpoint.
3. Export the affected Supabase schema and data before a destructive or
   irreversible migration. Use the Supabase dashboard backup for the project's
   plan or `supabase db dump` with credentials supplied outside the repository.
4. Download or inventory Storage objects affected by the change when a
   migration could rename or delete paths.
5. Test the migration in a private staging project or branch before production.
6. Never treat a local `.env` file or browser session as a backup.

Phase 0 code checkpoint:

- Base commit: `dad17c7769c47290303d5135dd171e39373d586b`
- Preserved password-recovery checkpoint: `0b7d4fb`
- Branch: `codex/phase-0-stabilization`
- Local patch backup: `/private/tmp/synetra-auth-recovery-before-phase0.patch`

The `/private/tmp` copy is only a secondary local safety copy. The Git commit is
the durable application-code checkpoint.

## Application rollback

1. Do not rewrite or delete the production branch.
2. Identify the last verified commit and create a normal revert commit:

   ```bash
   git revert <problem-commit>
   git push origin main
   ```

3. Allow Vercel to deploy the revert commit to staging first.
4. Run authentication, private-resource, nested-route, and refresh-persistence
   smoke tests.
5. Promote only the verified deployment.

## Database rollback

- Prefer forward-compatible corrective migrations over destructive down
  migrations.
- Add nullable columns first, backfill, then enforce constraints in a later
  migration.
- Do not drop or rename populated tables/columns in the same release that
  replaces them.
- Before any destructive production migration, obtain a restorable database
  backup and explicitly verify its timestamp.
- When rollback requires restoring data, pause writes, restore into a staging
  project first, validate organization counts and Storage references, and only
  then schedule the production restore.

## Required security verification before Phase 1 promotion

The current migration policies have been reviewed statically, but the following
integration tests still require a staging Supabase project with two synthetic
organizations and dedicated synthetic users:

1. Cross-organization reads and writes are denied.
2. A learner cannot create or update modules or resources.
3. A user cannot insert or modify their own membership or role.
4. A learner cannot view pending-review resources or private Storage objects.
5. An owner/admin can access only resources in their organization.
6. Signed URLs expire and cannot be used to list bucket contents.
7. Missing production configuration blocks application access.
8. A signed-in account without membership is blocked.
9. A learner is redirected away from the educator route.

## Known remaining risks

- The existing role enum does not yet distinguish educator, manager, and
  representative permissions.
- Learning progress, assignments, assessments, and competency remain in React
  memory and are not protected server-side.
- Upload validation relies on browser metadata and Storage allowlists; content
  sniffing, checksum verification, and malware scanning are not implemented.
- The client performs a multi-step row/upload/finalize sequence, which can leave
  failed rows or orphaned objects after partial failures.
- No database audit-event table exists yet.
- No automated staging database or RLS integration test harness exists yet.
