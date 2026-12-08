# AGENTS.md — Agentic Web Starter Contract

Single source of truth for all coding agents working in this repository (Cursor, Claude Code, Codex, Copilot, etc.). Keep this file concise; deep stage instructions live in `.agents/skills/`.

## 1. Stack & Architecture Invariants

- **Runtime**: Next.js 16 (App Router, `cacheComponents: true`) + React 19 + TypeScript (`strict: true`)
- **UI**: Tailwind CSS v4 + `shadcn/ui` (`@base-ui/react` primitives in `src/components/ui/`) + `lucide-react`
- **Data & Contracts**: `zod` (source of truth for input/output contracts in `src/contracts/`) + `drizzle-orm` (PostgreSQL schema in `src/db/schema.ts`, lazy client in `src/db/index.ts`)
- **Quality Gates**: ESLint + Prettier + `tsc --noEmit` + Vitest + Playwright

### Non-Negotiable Rules

1. **No route segment config exports** (`runtime`, `dynamic`, `revalidate`, `fetchCache`) while `cacheComponents: true` is enabled — use `"use cache"` and `cacheLife` when caching is needed.
2. **Read local framework docs before guessing**: check `node_modules/next/dist/docs/` for installed Next.js 16 APIs.
3. **Contract & Schema First**: define Zod schemas (`src/contracts/`) and Drizzle tables (`src/db/schema.ts`) before wiring handlers or UI.
4. **Use shadcn primitives**: build UI with `src/components/ui/*` and semantic tokens in `src/app/globals.css`. Do not hand-roll buttons, cards, tabs, or dialogs, and do not hardcode ad-hoc hex colors.
5. **Security by default**:
   - Every state-changing Route Handler (`POST`/`PUT`/`PATCH`/`DELETE`) must call `validateSameOriginWrite(request)` from `src/lib/security.ts`, validate input with Zod, and enforce auth/authz when user data is involved.
   - Never hardcode secrets, never log `DATABASE_URL` or tokens, never expose secrets via `NEXT_PUBLIC_*`, and never concatenate raw user input into SQL.
6. **Evidence before completion**: never claim a task is done without fresh passing output from `npm run gate` (and `npm run verify:browser` for any UI/route change).

## 2. Standard Commands

```bash
npm run dev              # Local dev server on http://127.0.0.1:41731
npm run check:fast       # Fast inner loop: ESLint + next typegen + tsc --noEmit
npm run format           # Format with Prettier
npm run test             # Unit & component tests (Vitest)
npm run gate             # Full local gate: format:check -> lint -> typecheck -> test -> build
npm run verify:browser   # Build check + Playwright desktop & mobile verification + screenshots
npm run feature:init -- <slug>  # Scaffold docs/specs/<slug>/{SPEC,PLAN}.md from templates
npm run db:generate      # Generate Drizzle SQL migrations from src/db/schema.ts
npm run db:migrate       # Apply migrations (requires DATABASE_URL)
```

## 3. Mandatory 6-Stage Workflow & Skills

Follow stages in order for every non-trivial feature or new web app. Load the matching skill on demand before starting that stage.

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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
