# Changelog

All notable changes to this project are documented here. Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this project is pre-1.0, so minor versions may include breaking changes while `main` is the supported line.

## [Unreleased]

### Added

- MIT license, English-first README with Chinese translation, community files, issue templates and demo/benchmark protocol.
- `create` / `adopt` CLI in `packages/create-agentic-web` (not yet published) with TDD coverage.
- Three workflow tracks (`full` / `standard` / `fast`), test-first Stage 3, `debug-systematic` skill, living spec + `spec:archive`, and `AC-N` acceptance-criteria traceability in `npm run guard`.
- Zod env contract, opt-in Better Auth (Drizzle adapter), owner-scoped example notes slice, `server-only` DB boundary.
- Local PostgreSQL via `docker-compose.yml`, checked-in Drizzle migration, CI migration step and auth-enabled E2E path.
- Machine-enforced invariants: ESLint forbidden exports/hex colors, route guard/spec/skill-link tests, `.claude/skills` symlinks.
- Canonical one-command install (`npx create-agentic-web@latest my-app`): bare-target create mode, unified command copy, and a short README written into generated apps.
- Shared `template-copy.mjs` exclusion table for the CLI and the npm template packer, so public-only docs, screenshots, design notes and scratch dirs never ship into new projects.
- Committed real-browser screenshots and social preview in `docs/assets/`, a reproducible 90–150 s recording script, `docs/WALKTHROUGH.md` (+ Chinese) and the maintainer checklist in `docs/LAUNCH.md`.
- README first screen with a one-sentence pitch, the single install command, real screenshot evidence and walkthrough links; Chinese version kept in sync; public-asset invariants behind `scripts/__tests__/public-assets.test.ts`.

### Fixed

- Browser verification now always builds fresh production output and uses a dedicated port, so it cannot silently test the dev server.

### Known limitations

- The `create-agentic-web` npm package and the GitHub template-repository toggle are not enabled yet.
- `npm audit` reports 4 moderate advisories in the pre-existing `drizzle-kit` → `@esbuild-kit/*` → `esbuild` dev dependency chain.
- Committed demo assets and a reproducible protocol are included; the recording, live demo deployment, npm publish, GitHub settings and benchmark CSV are maintainer actions listed in [docs/LAUNCH.md](./docs/LAUNCH.md). No benchmark numbers are claimed until the [docs/DEMO.md](./docs/DEMO.md) protocol produces them.

## [0.1.0] — initial scaffold (unreleased tag)

- Next.js 16 / React 19 / Tailwind v4 / shadcn/ui / Zod / Drizzle base, cross-agent `AGENTS.md`, six stage skills, SOP templates, CI gate, contract/security starter, health endpoint, workflow workbench.
