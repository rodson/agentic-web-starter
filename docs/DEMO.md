# Demo & Benchmark Protocol

This file is a **reproducible protocol**, not a results claim. No demo video or benchmark numbers are bundled with the repo; run the steps below to produce your own evidence before publishing a launch post or README badge.

## 1. Two-minute walkthrough (screen recording script)

Record 90–150 seconds without cuts, terminal font large, hide `.env.local`, English UI copy consistent with `README.md`. Start from a clean clone of this repo so the local CLI works before the npm package is published; after publishing, `npx create-agentic-web@latest demo-app` is the equivalent of the first line.

Exact command order:

```bash
node packages/create-agentic-web/index.mjs demo-app
cd demo-app
npm install
npm run feature:init -- team-bookmarks
# Ask your agent: "Read .agents/skills/01-spec-clarify/SKILL.md and
# reverse-interview me about team-bookmarks, then write
# docs/specs/team-bookmarks/SPEC.md."
npm run guard
npm run gate
npm run verify:browser
# Mark **Status**: Implemented in docs/specs/team-bookmarks/SPEC.md
# and make sure every AC-N appears in a test title (npm run guard checks this).
npm run spec:archive -- team-bookmarks
```

Five shots to hit (timestamps are targets, not claims):

| Time | Shot label   | What the viewer sees                                                                  |
| :--- | :----------- | :------------------------------------------------------------------------------------ |
| 0:00 | Agent 反问   | The agent asks clarifying questions instead of generating code; `SPEC.md` is approved |
| 0:25 | `guard` 变红 | A temporary bad route without `validateSameOriginWrite`; `npm run guard` fails        |
| 0:50 | `gate` 变绿  | Failing-first test → vertical slice → `npm run gate` passing                          |
| 1:15 | 浏览器截图   | `npm run verify:browser`, desktop + mobile screenshots in `artifacts/verification/`   |
| 1:35 | living spec  | `npm run spec:archive -- team-bookmarks` updates `docs/specs/CURRENT.md`              |

Also show the contract → schema → route → UI slice appearing between shots 2 and 3, and the approved `SPEC.md` with Non-goals, Zod/Drizzle contracts and `AC-N` criteria in shot 1. Delete the temporary bad route before shot 3.

Convert the capture to the README asset (record the screen at ≥1280×720, 10 fps target):

```bash
ffmpeg -i demo-capture.mov -vf "fps=10,scale=960:-1:flags=lanczos" -loop 0 docs/assets/demo.gif
```

After recording, replace the `docs/assets/hero-desktop.png` image line in `README.md` and `README.zh-CN.md` with `docs/assets/demo.gif` (see [LAUNCH.md](./LAUNCH.md) → Two first-screen patches). Keep the GIF small enough to load quickly in the README.

## 2. With/without harness comparison (no fabricated numbers)

Goal: measure what the harness actually buys, using the same model and the same prompt.

- **Task**: one small but real feature, e.g. "add a bookmark with title and URL, list only my bookmarks, guard writes, cover empty/error states". Fix model, time budget and prompt.
- **Arm A (harness)**: fresh `create` copy of this repo, with `AGENTS.md`, skills, and gates available to the agent.
- **Arm B (control)**: same stack scaffolded with `create-next-app` + the same libraries, no `AGENTS.md`, skills, guard scripts or CI gate.
- **Repeat** at least 5 times per arm with a fresh session each time; randomize order.
- **Record per run** in a CSV: `arm, run_id, wall_time_minutes, gate_pass_first_try, blockers_found_by_review, ac_ids_with_tests, console_errors, cross_site_write_blocked, human_interventions`.
- **Pre-register** how you score "done" (all `AC-N` criteria satisfied, 0 console errors, 0 unexpected 4xx/5xx, mutating endpoint guarded, owner-scoped query).
- **Report** medians and ranges, plus the raw CSV and the exact prompts. Do not claim significance from small samples; state the sample size and limitations.

A reusable skeleton for the CSV:

```csv
arm,run_id,wall_time_minutes,gate_pass_first_try,blockers_found_by_review,ac_ids_with_tests,console_errors,cross_site_write_blocked,human_interventions
```

## 3. Launch checklist (repository settings, not files)

The ordered maintainer checklist lives in [LAUNCH.md](./LAUNCH.md). Repository-setting items:

- [x] English-first `README.md` + Chinese translation, community files, issue/PR templates.
- [x] Reproducible demo protocol (this file) and committed demo assets in `docs/assets/` (`hero-desktop.png`, `hero-mobile.png`, `social-preview.png`).
- [x] `create`/`adopt` CLI in `packages/create-agentic-web`, with a shared template exclusion table and a generated-app README.
- [ ] Enable **Template repository** in GitHub repo settings.
- [ ] Add topics: `nextjs`, `ai-agents`, `starter-kit`, `agentic-engineering`, `drizzle`, `shadcn-ui`, `playwright`, `claude-code`.
- [ ] Upload `docs/assets/social-preview.png`, which shows the six-stage pipeline and the gate command (regenerate with the ffmpeg command in `docs/LAUNCH.md`).
- [ ] Enable Discussions and private vulnerability reporting; verify issue templates render.
- [ ] Follow [LAUNCH.md](./LAUNCH.md) step 3 to publish `create-agentic-web` and verify `npx create-agentic-web@latest smoke-app` in a clean environment.
- [ ] Tag `v0.1.0` and paste the release notes from `CHANGELOG.md`.
- [ ] Record the walkthrough above; publish the benchmark CSV before making performance claims.
