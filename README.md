# Synetra Founder MVP — Phase 1

This repository contains the stabilized Phase 1 Synetra demo. It preserves the original visual design while providing a supported React foundation, coherent navigation, accessible demo modals, maintainable fixture data, and automated smoke tests.

## Current scope

- Dashboard → Library → Foot & Ankle → Compression FT workflow
- Interactive learning tabs, reviews, quizzes, and in-session competency updates
- Clearly labeled future product areas
- Medical Education Director workspace at `/educator`
- Static demo resources plus a Supabase-backed private resource layer when configured
- Minimal founder email/password authentication and persistent PDF/image uploads
- No AI analysis, generated training content, video uploads, or PHI

Learning progress remains in memory. Milestone 1 persists only approved-source file bytes and their resource metadata; new resources remain `Pending Review` and are visible only to founder/admin members.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Local setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Quality checks

```bash
npm run lint
npm run format:check
npm run typecheck
npm test
npm run build
```

## Environment

Copy `.env.example` to `.env.local` after creating the Milestone 1 Supabase project. The browser receives only the project URL and publishable key. Never commit Supabase secret/service-role credentials; privileged credentials and model keys must remain server-side.

### Founder demo reset

Development mode displays a confirmed **Reset Demo State** control in the application sidebars. It restores competency scores, completed reviews, quiz attempts, learning-path progress, and mutable educator demo interactions to their seeds. It does not delete resources, accounts, approved content, or configuration.

Production builds hide this control by default. Set `VITE_ENABLE_FOUNDER_DEMO_TOOLS=true` only in an explicitly controlled founder/demo environment. Set it to `false` to hide it during development as well.

## Data safety

The Founder MVP is explicitly **no PHI**. Persistent uploads accept only PDF, PNG, JPG, and JPEG files up to 25 MB. Uploading and educational approval remain separate; new resources default to `Pending Review`.

## Project structure

- `src/data/` — demo content separated from page presentation
- `src/components/` — shared navigation, modal, and learning UI
- `src/context/` — temporary in-memory competency behavior
- `src/pages/` — route-level screens
- `src/styles/` — existing page styles plus shared modal styling
- `src/test/` — critical-route smoke tests

See `docs/phase-2-supabase-plan.md` for the proposed database schema and integration sequence. The repository now includes the Milestone 1 Supabase migrations for authentication, private resources, organization isolation, and module-aware uploads; the broader learning schema in that document remains a proposal.

See `docs/phase-0-security-and-rollback.md` for the current authorization boundary, backup procedure, and rollback runbook.

See `docs/medical-education-dashboard.md` for the educator dashboard scope, readiness rules, development-data boundary, and backend integration requirements.
