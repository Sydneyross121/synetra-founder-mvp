# Medical Education Director dashboard

Route: `/educator`

## Implemented

- Executive overview with product, team, region, role, and manager filters.
- Readiness metrics, evidence sufficiency, status thresholds, trends, distribution, team comparisons, competency summaries, gaps, and recent activity.
- Ranked knowledge gaps with severity, prevalence, affected teams, competency, owner, approved source, summarized evidence, and recommended action.
- Gap-detail workflow that creates a local draft education assignment.
- Team comparison and representative drill-down with sparse-evidence labeling and summarized evidence only.
- Assignment lifecycle demonstrations for Draft → Scheduled → Active.
- Knowledge-source view distinguishing Approved, In review, and Superseded materials.
- External-research review queue that is structurally and visually separated from approved internal knowledge.
- Lightweight Reports state and explicit empty states.
- Desktop, tablet, and mobile responsive rules.

## Development-data boundary

All people, teams, assessments, products, evidence snippets, sources, findings, and statistics in this view are fictional development records from `src/data/educatorData.ts`. No PHI or real employee information is included.

Filters, panels, assignment creation, and assignment state transitions operate in React memory. They reset after reload. No audit record is persisted yet.

The interface does not expose complete coaching transcripts. Evidence is limited to short fictional summaries necessary to explain a finding.

## Readiness model

The temporary thresholds are implemented in `src/lib/readiness.ts`:

- Ready: 85–100
- Nearly ready: 75–84
- Needs development: 55–74
- Critical attention: below 55
- Not assessed: no score

Evidence labels are based on assessment count and clearly mark fewer than three assessments as sparse. These rules are development defaults, not final validated methodology.

## Backend integration boundary

The data and aggregation utilities provide the current interface boundary. In Phase 2 they should be replaced with organization-scoped repository/service calls backed by Supabase RLS. Individual assessment events must remain separate from readiness snapshots so aggregates can be recalculated.

Required future controls include authenticated role resolution, organization/team authorization, server-side assignment and approval transitions, immutable audit events, and restricted/audited transcript access. The current front-end demonstration must not be treated as server-side authorization.
