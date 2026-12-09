# Agentic Web Starter

[![CI Verification Gate](https://github.com/rodson/agentic-web-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/rodson/agentic-web-starter/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

**Ship full-stack web apps with AI coding agents through a pipeline you can inspect and verify**: spec → design → vertical slice → real-browser verification → independent review → release, with rules enforced by scripts and CI rather than by hope.

`create-next-app` gives you a stack; this gives you the harness around it — `AGENTS.md`, six on-demand stage skills, and executable gates that decide when "done" is done.

```bash
npx create-agentic-web@latest my-app
```

[5-minute walkthrough](./docs/WALKTHROUGH.md) · [中文文档](./README.zh-CN.md) · [Demo & benchmark protocol](./docs/DEMO.md)

![The six-stage workflow workbench, captured by real-browser verification](docs/assets/hero-desktop.png)

## What you get

- **Executable rules.** ESLint bans forbidden Next.js 16 route-segment exports and hardcoded hex colors; `npm run guard` checks mutating route handlers, spec placeholders, `AC-N` traces and skill links; `npm run gate` runs format, lint, typecheck, tests and build.
- **A six-stage workflow that scales down.** Cross-agent `AGENTS.md` + `.agents/skills/` work in Cursor, Claude Code, Codex CLI and Copilot. Pick a `full`, `standard` or `fast` track; every track still requires fresh verification evidence.
- **A runnable full-stack slice.** Zod contracts → Drizzle schema → checked-in migration → guarded Route Handler → opt-in Better Auth → owner-scoped queries → Vitest and E2E tests. Copy the pattern, delete the example.

## Quick start

```bash
cd my-app
npm install
npm run gate            # format:check -> lint -> typecheck -> Vitest (incl. guard) -> build
npm run dev             # optional: http://127.0.0.1:41731 (GET /api/health)
```

No database, secret or Docker needed for the first green build. Run the other checks that every PR must pass:

```bash
npm run guard           # fast checks: route guards, spec placeholders/AC traces, skill links
npm run verify:browser  # fresh build + Playwright desktop & mobile + screenshots
```

> Install Chromium once on machines without system Chrome: `npx playwright install chromium`.
> `verify:browser` uses port `41732` and never reuses a dev server; set `PLAYWRIGHT_PORT` for parallel worktrees. CI sets `PLAYWRIGHT_SKIP_BUILD=1` because `npm run gate` just built.

## The 6-stage workflow

Detailed human-facing SOP: [docs/WORKFLOW.md](./docs/WORKFLOW.md). Visual constraints: [docs/DESIGN_SYSTEM.md](./docs/DESIGN_SYSTEM.md).

| Stage                     | Skill                                           | Artifact                                     | Exit gate                                                                        |
| :------------------------ | :---------------------------------------------- | :------------------------------------------- | :------------------------------------------------------------------------------- |
| 1. Spec & contract        | `.agents/skills/01-spec-clarify/SKILL.md`       | `docs/specs/<slug>/SPEC.md`                  | No `TBD`/`TODO`, Non-goals, Zod/Drizzle contracts, `AC-N` criteria, Human Gate 1 |
| 2. Design & reference UI  | `.agents/skills/02-ui-design-system/SKILL.md`   | `docs/DESIGN_SYSTEM.md` + one reference page | Semantic tokens, Ready/Loading/Empty/Error, desktop + mobile, Human Gate 2       |
| 3. Plan & vertical slice  | `.agents/skills/03-vertical-slice/SKILL.md`     | `PLAN.md` + slice + failing-first tests      | Test-first red→green, `check:fast` and `test` pass                               |
| 4. Automated verification | `.agents/skills/04-browser-verify/SKILL.md`     | `e2e/*.spec.ts` + screenshots                | `gate` and `verify:browser` fresh and green                                      |
| 5. Adversarial review     | `.agents/skills/05-adversarial-review/SKILL.md` | Review report in a fresh context             | 0 Blockers, re-run Stage 4 after fixes                                           |
| 6. Release & compounding  | `.agents/skills/06-release-compound/SKILL.md`   | Green CI + preview smoke + living spec       | CI/preview pass, `spec:archive`, encode lessons as checks                        |

**Tracks:** `full` = all six stages (new app, high-risk work); `standard` = 1,3,4,5,6 (new features; Stage 2 only for a new UI pattern); `fast` = failing regression test → minimal fix → Stage 4 (bugfixes and small changes), escalated to `standard` for auth, payments, or migrations. Bugs go through the supplementary `.agents/skills/debug-systematic/SKILL.md` protocol.

Start a feature with `npm run feature:init -- my-first-feature`, then ask your agent to read the Stage 1 skill and reverse-interview you before writing code.

### Adopt the harness in an existing Next.js app

```bash
npx create-agentic-web@latest adopt .
```

This layers only `AGENTS.md`, skills, docs, scripts, CI and config templates onto your app and never overwrites existing files unless `--force` is passed. The dependency-free CLI lives in `packages/create-agentic-web`; see [CONTRIBUTING.md](./CONTRIBUTING.md) to develop it from a clone.

## Stack

| Layer            | Choice                                                                                         |
| :--------------- | :--------------------------------------------------------------------------------------------- |
| Framework        | Next.js 16 App Router (`cacheComponents`), React 19, TypeScript strict                         |
| UI               | Tailwind CSS v4, shadcn/ui (`@base-ui/react`), lucide-react                                    |
| Contracts & data | Zod 4 (`src/contracts/`), Drizzle ORM + PostgreSQL (`src/db/schema.ts`, `drizzle/` migrations) |
| Auth             | Better Auth email/password, opt-in via `src/env.ts` + Drizzle adapter                          |
| Quality          | ESLint 10, Prettier, Vitest + Testing Library, Playwright, GitHub Actions                      |

## Environment, auth and the example slice

- `src/env.ts` is a Zod startup contract: a non-postgres `DATABASE_URL`, unknown `NODE_ENV`, or a `BETTER_AUTH_SECRET` shorter than 32 characters fails immediately, without printing secrets.
- Auth is **opt-in**: set `DATABASE_URL` and `BETTER_AUTH_SECRET` (see `.env.example`) and run `npm run db:up && npm run db:migrate`. A fresh clone builds without either. The handler is mounted at `/api/auth/[...all]`; the client helper is `src/lib/auth-client.ts`.
- `/api/example/notes` is a deletable reference vertical slice: `validateSameOriginWrite` → Zod strict input → `getSessionUserId` → `checkOwnership` (`src/lib/authz.ts`) → owner-scoped Drizzle query. `e2e/api-guards.spec.ts` proves cross-site writes, over-posted payloads and anonymous access are rejected.
- CI runs `services.postgres`, applies the checked-in migration, and injects a CI-only demo secret. See [docs/WORKFLOW.md](./docs/WORKFLOW.md) and [docs/DEMO.md](./docs/DEMO.md).

## Machine-enforced invariants

`AGENTS.md` is not just prose. `eslint.config.mjs` restricts forbidden route-segment config exports and hardcoded hex colors. `npm run guard` (Vitest) checks mutating route handlers, spec placeholders/status, `AC-N` traceability to test titles, the living spec, and `.claude/skills` symlinks. On pull requests, `scripts/check-human-gate.mjs` requires an approved/implemented SPEC for `src/` changes (or `**Track**: Fast` with a regression test). When something breaks, add a check first, then a rule, then docs.

## Compatible with Spec Kit, OpenSpec and Superpowers

No hard dependency on any of them. If your agent has such a plugin installed, this repo's invariants, artifacts, human gates, and `gate`/`verify:browser` commands take precedence; brainstorming/specify output goes into `docs/specs/<slug>/SPEC.md`; TDD, debugging and fresh-context review feed Stages 3–5. See `AGENTS.md` section 5. The living-spec/archive lifecycle is inspired by OpenSpec; the debugging skill by systematic-debugging workflows.

## Repository layout

```text
AGENTS.md, CLAUDE.md          cross-agent contract and Claude Code pointer
.agents/skills/               6 stage skills + debug-systematic
.claude/skills/               symlinks for Claude Code discovery (npm run agents:sync)
docs/                         WORKFLOW.md, DESIGN_SYSTEM.md, WALKTHROUGH.md, LAUNCH.md, templates, specs
docs/assets/                  committed demo screenshots and social preview
scripts/                      gate.sh, verify-browser.sh, feature/init, archive, sync, guard
e2e/, src/                    Playwright specs; Next.js app, contracts, db, env, lib
drizzle/, docker-compose.yml  checked-in migrations and local PostgreSQL
packages/create-agentic-web/  create/adopt CLI (not yet published)
.github/                      CI gate, PR template, issue templates
```

## Community

- [CONTRIBUTING.md](./CONTRIBUTING.md) — setup, workflow tracks, PR requirements
- [SECURITY.md](./SECURITY.md) — reporting vulnerabilities
- [CHANGELOG.md](./CHANGELOG.md) — release notes
- [docs/DEMO.md](./docs/DEMO.md) — reproducible demo and benchmark protocol
- [docs/LAUNCH.md](./docs/LAUNCH.md) — maintainer launch checklist

## License

[MIT](./LICENSE)
