# Demo & Benchmark Protocol

This file is a **reproducible protocol**, not a results claim. No demo video or benchmark numbers are bundled with the repo; run the steps below to produce your own evidence before publishing a launch post or README badge.

## 1. Two-minute walkthrough (screen recording script)

Start from a clean clone and record these steps without cuts. Target length: 90–150 seconds.

```bash
node packages/create-agentic-web/index.mjs create ../demo-app
cd ../demo-app
npm install
npm run feature:init -- team-bookmarks
# Ask your agent: "Read .agents/skills/01-spec-clarify/SKILL.md and reverse-interview me
# about team-bookmarks, then write docs/specs/team-bookmarks/SPEC.md."
```

On camera, show:

1. The agent asking clarifying questions instead of generating code; the approved `SPEC.md` with Non-goals, Zod/Drizzle contracts and `AC-N` criteria.
2. A failing test written first, then the vertical slice appearing (contract → schema → route → UI).
3. `npm run guard` catching a deliberately removed `validateSameOriginWrite` call (add a temporary bad route, show the red gate, delete it, show green).
4. `npm run gate` and `npm run verify:browser` with desktop/mobile screenshots in `artifacts/verification/`.
5. `npm run spec:archive -- team-bookmarks` updating `docs/specs/CURRENT.md`.

Keep the terminal font large, hide `.env.local`, and use English UI copy consistently with `README.md`.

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

- [ ] Enable **Template repository** in GitHub repo settings.
- [ ] Add topics: `nextjs`, `ai-agents`, `starter-kit`, `agentic-engineering`, `drizzle`, `shadcn-ui`, `playwright`, `claude-code`.
- [ ] Upload a social preview image that shows the six-stage pipeline and the gate command.
- [ ] Enable Discussions and private vulnerability reporting; verify issue templates render.
- [ ] Publish `create-agentic-web` (see `CONTRIBUTING.md`), then verify `npx create-agentic-web@latest create smoke-app` in a clean environment.
- [ ] Tag `v0.1.0` and paste the release notes from `CHANGELOG.md`.
- [ ] Record the walkthrough above; publish the benchmark CSV before making performance claims.
