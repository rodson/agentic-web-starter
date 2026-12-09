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

### Fixed

- Browser verification now always builds fresh production output and uses a dedicated port, so it cannot silently test the dev server.

### Known limitations

- The `create-agentic-web` npm package and the GitHub template-repository toggle are not enabled yet.
- `npm audit` reports 4 moderate advisories in the pre-existing `drizzle-kit` → `@esbuild-kit/*` → `esbuild` dev dependency chain.
- Demo video and with/without-harness benchmark results are not included; [docs/DEMO.md](./docs/DEMO.md) contains a reproducible protocol.

## [0.1.0] — initial scaffold (unreleased tag)

- Next.js 16 / React 19 / Tailwind v4 / shadcn/ui / Zod / Drizzle base, cross-agent `AGENTS.md`, six stage skills, SOP templates, CI gate, contract/security starter, health endpoint, workflow workbench.
