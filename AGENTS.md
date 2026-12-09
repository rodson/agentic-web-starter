# AGENTS.md — Agentic Web Starter Contract

Single source of truth for all coding agents working in this repository (Cursor, Claude Code, Codex, Copilot, etc.). Keep this file concise; deep stage instructions live in `.agents/skills/`.

## 1. Stack & Architecture Invariants

- **Runtime**: Next.js 16 (App Router, `cacheComponents: true`) + React 19 + TypeScript (`strict: true`)
- **UI**: Tailwind CSS v4 + `shadcn/ui` (`@base-ui/react` primitives in `src/components/ui/`) + `lucide-react`
- **Data & Contracts**: `zod` (source of truth for input/output contracts in `src/contracts/`) + `drizzle-orm` (PostgreSQL schema in `src/db/schema.ts`, checked-in migrations in `drizzle/`, lazy client in `src/db/index.ts`)
- **Runtime Config & Auth**: Zod env contract in `src/env.ts`; opt-in `better-auth` (email/password, Drizzle adapter) in `src/lib/auth.ts`, enabled only when `DATABASE_URL` + `BETTER_AUTH_SECRET` are set
- **Quality Gates**: ESLint + Prettier + `tsc --noEmit` + Vitest (unit, component & repo invariants) + Playwright

### Non-Negotiable Rules

1. **No route segment config exports** (`runtime`, `dynamic`, `revalidate`, `fetchCache`) while `cacheComponents: true` is enabled — use `"use cache"` and `cacheLife` when caching is needed.
2. **Read local framework docs before guessing**: check `node_modules/next/dist/docs/` for installed Next.js 16 APIs.
3. **Contract & Schema First**: define Zod schemas (`src/contracts/`) and Drizzle tables (`src/db/schema.ts`) before wiring handlers or UI.
4. **Use shadcn primitives**: build UI with `src/components/ui/*` and semantic tokens in `src/app/globals.css`. Do not hand-roll buttons, cards, tabs, or dialogs, and do not hardcode ad-hoc hex colors.
5. **Security by default**:
   - Every state-changing Route Handler (`POST`/`PUT`/`PATCH`/`DELETE`) must call `validateSameOriginWrite(request)` from `src/lib/security.ts`, validate input with Zod, and enforce auth/authz when user data is involved. `npm run guard` enforces this on `src/app/**/route.ts`.
   - Read environment variables through `src/env.ts`; never hardcode secrets, never log `DATABASE_URL` or tokens, never expose secrets via `NEXT_PUBLIC_*`, and never concatenate raw user input into SQL.
   - For protected resources: derive the owner from `getSessionUserId(request)`, check `checkOwnership()` from `src/lib/authz.ts`, and scope every Drizzle query by owner. See `src/app/api/example/notes/route.ts`.
6. **Evidence before completion**: never claim a task is done without fresh passing output from `npm run gate` (and `npm run verify:browser` for any UI/route change).

## 2. Standard Commands

```bash
npm run dev              # Local dev server on http://127.0.0.1:41731
npm run check:fast       # Fast inner loop: ESLint + next typegen + tsc --noEmit
npm run format           # Format with Prettier
npm run test             # Unit, component & repo-invariant tests (Vitest)
npm run guard            # Fast check of route guards, spec placeholders & skill links
npm run gate             # Full local gate: format:check -> lint -> typecheck -> test -> build
npm run verify:browser   # Fresh build + Playwright desktop & mobile on 41732 (PLAYWRIGHT_PORT override)
npm run feature:init -- <slug>  # Scaffold docs/specs/<slug>/{SPEC,PLAN}.md from templates
npm run db:generate      # Generate Drizzle SQL migrations from src/db/schema.ts
npm run db:migrate       # Apply migrations (requires DATABASE_URL)
npm run db:up            # Start local PostgreSQL via docker-compose.yml
npm run spec:archive -- <slug>  # Archive an implemented spec into the living spec
npm run agents:sync      # Recreate .claude/skills symlinks to .agents/skills/
```

## 3. Mandatory 6-Stage Workflow & Skills

**Pick a track first** (see `docs/WORKFLOW.md`): `full` (new app / high-risk: all 6 stages), `standard` (new feature: 1,3,4,5,6; Stage 2 only for a new UI pattern), `fast` (bugfix / small change: failing regression test via `.agents/skills/debug-systematic/SKILL.md` → Stage 3 minimal fix → Stage 4). Every track still requires fresh `npm run gate` (and `npm run verify:browser` for UI/route changes).

**Test first, always**: write a failing test, watch it fail for the right reason, then write minimal code; put the `AC-N` id in test titles. `npm run guard` checks AC traceability for approved/implemented specs. Debug with `.agents/skills/debug-systematic/SKILL.md`. At Stage 6, mark the spec `Implemented` and run `npm run spec:archive -- <slug>` so `docs/specs/CURRENT.md` stays the living source of truth.

Follow stages in order within the chosen track. Load the matching skill on demand before starting that stage.

| Stage                     | Skill                                           | Required Artifact                              | Hard Exit Gate                                                                                  | Human Gate                               |
| :------------------------ | :---------------------------------------------- | :--------------------------------------------- | :---------------------------------------------------------------------------------------------- | :--------------------------------------- |
| 1. Spec & Contract        | `.agents/skills/01-spec-clarify/SKILL.md`       | `docs/specs/<slug>/SPEC.md`                    | Zero `TBD`/`TODO`; Non-goals, contracts, vertical slices & acceptance criteria defined          | Approve `SPEC.md` before coding          |
| 2. Design & Reference UI  | `.agents/skills/02-ui-design-system/SKILL.md`   | `docs/DESIGN_SYSTEM.md` + 1 Reference Page     | Semantic tokens; Ready/Loading/Empty/Error + desktop/mobile states; anti-slop check             | Approve Reference Page before scaling UI |
| 3. Plan & Vertical Slice  | `.agents/skills/03-vertical-slice/SKILL.md`     | `docs/specs/<slug>/PLAN.md` + slice + tests    | One vertical slice at a time; Zod + Drizzle + Vitest tests; `npm run check:fast` passes         | Review high-risk schema/auth decisions   |
| 4. Automated Verification | `.agents/skills/04-browser-verify/SKILL.md`     | Passing `gate` + screenshots + `e2e/*.spec.ts` | `npm run gate` & `npm run verify:browser` pass; 0 console errors, 0 unexpected 4xx/5xx          | None (evidence attached to PR)           |
| 5. Adversarial Review     | `.agents/skills/05-adversarial-review/SKILL.md` | Review findings (fresh context)                | Run in clean session/subagent; 0 Blocker security/logic/spec issues; re-run Stage 4 after fixes | Review auth, payments, migrations & UX   |
| 6. Release & Compound     | `.agents/skills/06-release-compound/SKILL.md`   | Green CI + Preview smoke + rule update         | CI green, `/api/health` verified, repeat mistakes encoded into ESLint/tests/`AGENTS.md`         | Approve prod deploy & destructive SQL    |

## 4. Compounding Lessons (Keep Short, Prune Obsolete Entries)

- `shadcn/ui` in this repo uses `@base-ui/react` (`base-nova` style) — inspect `src/components/ui/*` before assuming Radix prop names.
- Next.js injects `<div role="alert" id="__next-route-announcer__">` — scope Playwright alert locators with `.filter({ hasText: ... })`.
- `.gitignore` ignores `.env*` except `.env.example`; never commit real `.env` files.
- Keep MCP servers minimal (see `.mcp.example.json`); prefer CLI + skills for testing, docs, and git.
- Approved/Implemented specs need every `AC-N` in a test title; `docs/specs/CURRENT.md` is the living spec, archived changes live in `docs/specs/archive/`.
- `AGENTS.md` rules are machine-enforced: ESLint bans route segment config exports & hex colors; `npm run guard` checks mutating-route guards, spec placeholders and skill links. Put new invariants behind a check, not only prose.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 5. Interop with External Workflow Tooling (Optional)

This file plus `.agents/skills/` are the single source of truth. If the agent has Superpowers, GitHub Spec Kit, OpenSpec, or a similar workflow plugin/tool installed by the user:

- Repo invariants, stage artifacts (`docs/specs/<slug>/SPEC.md`, `PLAN.md`), human gates, and `npm run gate` / `npm run verify:browser` always take precedence. Do not create a parallel `specs/`, `constitution`, or `changes/` directory as the source of truth.
- Brainstorming / specify / clarify phases write their output into `docs/specs/<slug>/SPEC.md` and still wait for Human Gate 1.
- TDD, systematic debugging, worktree isolation, and fresh-context review are welcome, as long as their results feed Stage 3–5 exit gates.
- Never bypass or silence a repo check because an external tool suggests a different command.
