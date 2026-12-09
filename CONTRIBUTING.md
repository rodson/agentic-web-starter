# Contributing

Thanks for improving Agentic Web Starter. This repo is both a starter kit and a demonstration of its own workflow, so changes are held to the same gate they teach.

## Setup

```bash
npm install
cp .env.example .env.local
npm run gate            # format, lint, typecheck, unit + invariant tests, build
npm run verify:browser  # desktop + mobile Playwright (install Chromium first if needed)
```

Optional: `npm run db:up && npm run db:migrate` to exercise the auth/database path locally. CI always runs that path with `services.postgres`.

## Pick a track

- **full** — new app or high-risk architecture: all six stages, both human gates.
- **standard** — new feature or multi-file change: stages 1, 3, 4, 5, 6.
- **fast** — bugfix or small tweak: failing regression test → minimal fix → stage 4. Escalate for auth, payments or migrations.

See [docs/WORKFLOW.md](./docs/WORKFLOW.md) and `AGENTS.md`. For any bug, follow `.agents/skills/debug-systematic/SKILL.md` before proposing a fix.

## Non-negotiables for a PR

1. **Test first.** Write a failing test, watch it fail with the expected reason, then implement minimally. If the work has a spec, put its `AC-N` ids in test titles.
2. **Declare the track.** The PR body must include `**Track**: Full | Standard | Fast` exactly; CI's human-gate check reads it, and `Fast` requires a changed test file.
3. **Fresh evidence.** Run `npm run gate` and (for UI/route changes) `npm run verify:browser`, and fill in `.github/PULL_REQUEST_TEMPLATE.md` including the track, spec link, and screenshots.
4. **Independent review.** Security, logic and spec drift should be reviewed in a fresh context per stage 5.
5. **Compound the lesson.** Prefer a new ESLint rule, Zod constraint, Vitest/Playwright regression or `npm run guard` check over adding prose to `AGENTS.md`.
6. **Keep the harness portable.** No new runtime dependency without a clear reason; never hardcode secrets, ports in docs without an override, or framework-version-specific APIs without checking installed docs.

## Editing skills and docs

- `.agents/skills/` is the source of truth. After adding a skill directory, run `npm run agents:sync` to recreate `.claude/skills` symlinks; `npm run guard` checks that every skill is linked.
- `docs/specs/CURRENT.md` is the living spec. Archive implemented change specs with `npm run spec:archive -- <slug>`; never rewrite archived history.
- `README.md`, `docs/WORKFLOW.md` and `docs/DESIGN_SYSTEM.md` are English-first; Chinese translations live in `README.zh-CN.md`, `docs/WORKFLOW.zh-CN.md` and `docs/DESIGN_SYSTEM.zh-CN.md`. Update both when a fact changes.

## Developing the CLI from a clone

The `create`/`adopt` CLI is in `packages/create-agentic-web` and needs no dependencies. From a clone, run it directly to generate a scratch app or layer the harness onto an existing one:

```bash
node packages/create-agentic-web/index.mjs ../my-new-app
node packages/create-agentic-web/index.mjs adopt ../existing-next-app
```

`create` copies the template into a clean directory (excluding `.git`, `node_modules`, build artifacts, local env files, and public-repo-only assets) and renames the package. `adopt` layers only the agent harness onto an existing Next.js app and never overwrites existing files unless `--force` is passed. Public docs and screenshot assets stay in this repo; `template-copy.mjs` is the single source of truth for exclusions. See [docs/LAUNCH.md](./docs/LAUNCH.md) for the ordered maintainer launch checklist and the GitHub "Template repository" toggle (a repository setting, not a file).

## Releasing the creator CLI

The `create-agentic-web` npm package is **not published yet**. Checklist: `npm run cli:pack` → verify `npx create-agentic-web@latest --help` in a clean directory → `npm publish packages/create-agentic-web --registry https://registry.npmjs.org` (maintainers only) → tag and update `CHANGELOG.md`. Never publish from a working tree containing `.env.local` or verification artifacts; `pack-template.mjs` excludes them, and its tests assert that.

## Reporting security issues

See [SECURITY.md](./SECURITY.md). Do not open public issues for vulnerabilities.
