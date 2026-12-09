---
name: 06-release-compound
description: Stage 6 of the fixed web app workflow. Verify CI and Preview deployment health, ensure reversible database rollouts, and compound lessons learned back into ESLint, tests, AGENTS.md, or skills.
---

# Stage 6: Preview Deploy, Release Verification & Compounding

## Trigger

Use when a reviewed change is ready for PR merge, Preview verification, production release, or post-incident closure.

## Protocol

1. **PR & CI Gate**
   - Fill `.github/PULL_REQUEST_TEMPLATE.md` completely (Spec link, `npm run gate` summary, browser screenshots/evidence, migration notes).
   - Confirm `.github/workflows/ci.yml` passes completely (format, lint, typecheck, unit tests, production build, Playwright E2E).
2. **Preview Environment Verification**
   - Deploy to a branch Preview environment (e.g. Vercel / Cloudflare / hosting platform) before production.
   - Verify:
     - `GET /api/health` returns HTTP `200` with expected JSON.
     - Core user journeys work against Preview URL (catches proxy headers, env vars, CORS, SSR, and asset path bugs that localhost hides).
3. **Safe, Reversible Database & Production Release**
   - For Drizzle schema changes, follow **Expand & Contract**: deploy additive backward-compatible migrations first, roll out app code, and remove deprecated columns only in a later release.
   - Never let an autonomous agent execute destructive production SQL (`DROP`, `TRUNCATE`, irreversible backfill) without explicit human approval and verified backup/rollback steps.
4. **Observability Feedback Loop**
   - Connect production error monitoring (e.g. Sentry MCP) so runtime stack traces feed back into Stage 3 bugfix slices starting with a failing regression test.
5. **Living Spec Close-Out**
   - Set `**Status**: Implemented` in `docs/specs/<slug>/SPEC.md`, ensure every `AC-N` maps to a test (`npm run guard`), then run `npm run spec:archive -- <slug>` to move the change spec into `docs/specs/archive/` and append the shipped capability to `docs/specs/CURRENT.md`.
6. **Compounding Engineering (Mandatory Close-Out)**
   - Review every defect caught in Stage 4, Stage 5, or Preview/Production and encode the prevention at the highest leverage layer:
     1. **Automated check** (ESLint rule, Zod constraint, Vitest/Playwright regression test) — preferred.
     2. **One-line invariant** in `AGENTS.md` Section 4 (prune stale lines to keep `AGENTS.md` concise).
     3. **Checklist update** in the relevant `.agents/skills/*/SKILL.md`.

## Hard Exit Gate

- CI pipeline green and Preview smoke check verified.
- Production release and any database migrations explicitly approved by a human owner.
- At least one durable check, test, or rule updated whenever a non-trivial pitfall occurred.
- The change spec is archived and `docs/specs/CURRENT.md` reflects current behavior.
