# 5-Minute Walkthrough

Reproduce the harness's verification gates in a fresh project. This is a **gate exercise**, not a full agent session: the "agent reverse-interview → SPEC.md" part is shown in the [demo recording](./DEMO.md) and takes longer than five minutes.

## 1. Create the app

```bash
npx create-agentic-web@latest my-app
```

Artifact: `my-app/` with `AGENTS.md`, `.agents/skills/`, `docs/`, `scripts/` and a short [app README](../packages/create-agentic-web/generated-readme.md). Evidence: no `.git`, `node_modules`, `.env.local`, `docs/assets/` or `docs/superpowers/` in the new project.

## 2. Install and check the baseline

```bash
cd my-app && npm install
```

Then run `npm run gate`. Artifact: a passing format → lint → typecheck → tests → build run. Evidence: `ALL LOCAL GATE CHECKS PASSED.` on a fresh clone, with no database or secret configured.

## 3. Start a feature spec

```bash
npm run feature:init -- my-first-feature
```

Artifact: `docs/specs/my-first-feature/SPEC.md` and `PLAN.md` from the templates, with `- **Status**: Draft` and no unresolved placeholders (the init script substitutes `<slug>`, `<Feature Title>` and `<YYYY-MM-DD>`). Evidence: `npm run guard` passes on the fresh spec; write `TBD` into the SPEC and watch it fail with "contains TBD/TODO marker", then remove it.

## 4. Prove the gates catch a mistake

```bash
npm run guard
```

Artifact: the guard report. Evidence: temporarily remove `validateSameOriginWrite` from a mutating Route Handler and watch `npm run guard` fail; restore it and watch it pass. This is shot 2 of the [demo recording](./DEMO.md).

## 5. Verify in a real browser and close the loop

```bash
npm run verify:browser
```

Then close the loop: set `- **Status**: Implemented` in the SPEC, make sure every `AC-N` criterion appears in a test title (`npm run guard` checks that for implemented specs), and run `npm run guard` again before `npm run spec:archive -- my-first-feature`. Artifacts: `e2e/*.spec.ts` run green, desktop/mobile screenshots in `artifacts/verification/` (see the committed reference copies [desktop](assets/hero-desktop.png), [mobile](assets/hero-mobile.png) and [full page](assets/workbench-full.png)), `GET /api/health` returning 200, and an updated `docs/specs/CURRENT.md`.

Next: ask your agent to read `.agents/skills/01-spec-clarify/SKILL.md` and reverse-interview you, then follow the six stages in [WORKFLOW.md](./WORKFLOW.md).

[中文版](./WALKTHROUGH.zh-CN.md)
