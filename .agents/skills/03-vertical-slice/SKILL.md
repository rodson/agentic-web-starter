---
name: 03-vertical-slice
description: Stage 3 of the fixed web app workflow. Write docs/specs/<slug>/PLAN.md and implement one end-to-end vertical slice at a time (Zod contract -> Drizzle schema -> server/API -> UI -> Vitest tests) with tight static checks.
---

# Stage 3: Planning & Vertical Slice Development

## Trigger

Use after `SPEC.md` (and Reference Page, if UI-heavy) is approved.

## Protocol

1. **Write `docs/specs/<slug>/PLAN.md` before editing source files**
   - Fill `docs/specs/<slug>/PLAN.md` from `docs/templates/PLAN.md`:
     - Slice scope & exact files to create/modify
     - Schema & migration impact (`src/db/schema.ts`, `drizzle/`)
     - API/Server Action contracts (`src/contracts/`) and security checks (`validateSameOriginWrite`, auth/authz)
     - Unit, component, and E2E test plan
     - Rollback strategy
2. **Verify library APIs against installed versions**
   - Check `node_modules/next/dist/docs/` for Next.js 16 APIs before writing Route Handlers, caching, or layout code.
   - Use Context7 (CLI or MCP) when integrating unfamiliar third-party libraries; verify retrieved docs match `package.json` versions.
3. **Implement one vertical slice end-to-end (test first)**
   - **Iron law**: no production code without a failing test first. Write the smallest failing test for the slice's `AC-N` items, run it and read the failure, then write the minimal code to pass it. Put the AC id in the test title so `npm run guard` can trace it.
   - For any bug or unexpected behavior, load `.agents/skills/debug-systematic/SKILL.md` before proposing a fix.
   - Order of implementation:
     1. Zod contract (`src/contracts/*.ts`) + **failing** unit tests for valid/invalid payloads.
     2. Drizzle table & query module (`src/db/schema.ts`, `src/db/*.ts`) — always parameterized, never raw string SQL interpolation.
     3. Route Handler / server logic (`src/app/api/**` or server module) — validate inputs with Zod, guard mutations with `validateSameOriginWrite(request)`, handle missing `DATABASE_URL` cleanly if local mock/fallback is required.
     4. UI components (`src/components/**`, `src/app/**`) using `src/components/ui/*` primitives and all four states.
     5. Vitest unit & component tests covering core logic, edge cases, error paths, and every SPEC `AC-N` acceptance criterion.
4. **Tight deterministic inner loop**
   - Run `npm run check:fast` and `npm run test` after each slice.
   - Commit each working vertical slice as a small, logical commit before starting the next slice.
   - When starting a new unrelated slice, prefer a fresh agent session (or Git worktree for parallel independent slices) to prevent context drift.

## Hard Exit Gate

- `docs/specs/<slug>/PLAN.md` reflects the implemented slice.
- `npm run check:fast` (`eslint` + `next typegen` + `tsc --noEmit`) exits `0`.
- `npm run test` (Vitest) exits `0` with tests covering the new contract, security/validation paths, UI behavior, and all `AC-N` ids from the approved `SPEC.md`.
- Ready to enter Stage 4 (`04-browser-verify`).
