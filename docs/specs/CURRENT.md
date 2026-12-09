# Current Capabilities (Living Spec)

This file is the **source of truth for current system behavior**, inspired by OpenSpec's living-spec model. Per-feature `docs/specs/<slug>/SPEC.md` files describe a _change_; once implemented (Stage 6), run `npm run spec:archive -- <slug>` to move the change into `docs/specs/archive/` and record the shipped capability here.

## Capabilities

- `workspace-health-api` (2026-12-09): `GET /api/health` returns a Zod-validated status payload including database configuration state, with no secret leakage.
- `contract-and-schema-base` (2026-12-09): Zod contracts in `src/contracts/`, Drizzle schema + checked-in migration in `drizzle/`, lazy `server-only` DB client.
- `cross-site-write-guard` (2026-12-09): `validateSameOriginWrite` (Sec-Fetch-Site) plus safe navigation URL checks, enforced on mutating route handlers by `npm run guard`.
- `opt-in-auth-and-ownership` (2026-12-09): Better Auth email/password is opt-in via `src/env.ts`; owner-scoped example notes slice demonstrates anti-IDOR queries.
- `deterministic-verification-gate` (2026-12-09): `npm run gate` (format, lint, typecheck, unit + invariant tests, build) and `npm run verify:browser` (desktop + mobile Playwright with screenshot evidence).
- `six-stage-agent-workflow` (2026-12-09): cross-agent `AGENTS.md` + `.agents/skills/` stage skills + SOP templates + CI gate.

## How to update

1. Only archive a spec whose `**Status**` is `Implemented` and whose `AC-N` items all map to tests (`npm run guard`).
2. `npm run spec:archive -- <slug>` moves the change to `docs/specs/archive/<slug>-<date>/` and appends a one-line capability here.
3. If behavior changes later, create a new change spec; do not rewrite history in the archive.
