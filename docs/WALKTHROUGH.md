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

Artifact: `docs/specs/my-first-feature/SPEC.md` and `PLAN.md` from the templates. Evidence: `npm run guard` reports the spec placeholders until you fill them in — the guard is executable, not prose.

## 4. Prove the gates catch a mistake

```bash
npm run guard
```

Artifact: the guard report. Evidence: temporarily remove `validateSameOriginWrite` from a mutating Route Handler and watch `npm run guard` fail; restore it and watch it pass. This is shot 2 of the [demo recording](./DEMO.md).

## 5. Verify in a real browser and close the loop

```bash
npm run verify:browser
```

Then `npm run spec:archive -- my-first-feature`. Artifacts: `e2e/*.spec.ts` run green, desktop/mobile screenshots in `artifacts/verification/` (see the committed reference copies [desktop](assets/hero-desktop.png) and [mobile](assets/hero-mobile.png)), `GET /api/health` returning 200, and an updated `docs/specs/CURRENT.md`.

Next: ask your agent to read `.agents/skills/01-spec-clarify/SKILL.md` and reverse-interview you, then follow the six stages in [WORKFLOW.md](./WORKFLOW.md).

[中文版](./WALKTHROUGH.zh-CN.md)
