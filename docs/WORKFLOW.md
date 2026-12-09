# Agentic Web Development Workflow (6-Stage SOP)

> 中文版: [WORKFLOW.zh-CN.md](./WORKFLOW.zh-CN.md)

This document is for human developers and tech leads, used alongside the root `AGENTS.md` and `.agents/skills/`. Its goal is to codify AI Agent web app development from "free-form chat generation" into an engineering pipeline that is **repeatable, verifiable, rollback-capable, and continuously compounding**.

---

## Stage Overview & Exit Gates

| Stage                         | Owner                     | Skill                                           | Required Artifact                                                | Exit Gate                                                                                        | Human Gate                                                                         |
| :---------------------------- | :------------------------ | :---------------------------------------------- | :--------------------------------------------------------------- | :----------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------- |
| **1. Spec & Contract**        | Human + Agent             | `.agents/skills/01-spec-clarify/SKILL.md`       | `docs/specs/<slug>/SPEC.md`                                      | No `TBD`/`TODO`; Non-goals, data contracts, vertical slices and acceptance criteria defined      | **Human approval required** for `SPEC.md` before development starts                |
| **2. Design & Reference UI**  | Agent + Human             | `.agents/skills/02-ui-design-system/SKILL.md`   | Update `docs/DESIGN_SYSTEM.md` + 1 baseline reference page       | Semantic tokens consistent; covers four states and desktop/mobile; no "AI template look"         | **Human acceptance of the reference page required** before rolling out other pages |
| **3. Plan & Vertical Slice**  | Agent                     | `.agents/skills/03-vertical-slice/SKILL.md`     | `docs/specs/<slug>/PLAN.md` + business slice + Vitest unit tests | Zod -> Drizzle -> API -> UI wired end-to-end, small commits, `npm run check:fast` green          | Review high-risk schema / permission design                                        |
| **4. Automated Verification** | Agent                     | `.agents/skills/04-browser-verify/SKILL.md`     | Gate output + screenshots + `e2e/*.spec.ts`                      | `npm run gate` and `npm run verify:browser` green (0 console/network errors)                     | No manual rerun of basic regression needed                                         |
| **5. Adversarial Review**     | Independent Agent + Human | `.agents/skills/05-adversarial-review/SKILL.md` | Review findings (see `REVIEW_REPORT.md`)                         | **Must start a clean context**; 0 Blocker security/logic/spec issues; re-run Stage 4 after fixes | Human focus on auth, payments/write operations, migrations and interaction UX      |
| **6. Release & Compound**     | CI + Human + Agent        | `.agents/skills/06-release-compound/SKILL.md`   | Preview URL + rules/tests written back                           | CI green + Preview `/api/health` and main flows pass + pitfalls codified as guardrails           | Approve production release and irreversible database changes                       |

---

## Three Workflow Tracks (Pick a Track First, Then Follow the Stages)

Not every change needs the full 6 stages. Pick a track by risk, but **no track may skip** `npm run gate` (add `npm run verify:browser` for UI/route changes).

| Track        | Use When                                                                     | Required Stages                                                                                                      | Human Gate                                                                            | Minimum Evidence                                                |
| :----------- | :--------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------ | :-------------------------------------------------------------- |
| **Full**     | New web app, core architecture/auth refactor, first-time design system setup | 1→2→3→4→5→6                                                                                                          | Gate 1 (SPEC) + Gate 2 (reference page) + release approval                            | All artifacts from the 6 stages                                 |
| **Standard** | New business feature, multi-file change                                      | 1→3→4→5→6 (Stage 2 only when introducing a new UI pattern)                                                           | Gate 1 + release approval (when high-risk writes are involved)                        | SPEC/PLAN, AC traceability, gate and screenshots, review report |
| **Fast**     | Bug fixes, copy/style tweaks, dependency patches                             | Write a failing reproduction test first (`.agents/skills/debug-systematic/SKILL.md`) → Stage 3 minimal fix → Stage 4 | Escalate to Standard only when auth, payments or irreversible migrations are involved | Regression test + fresh `gate` output                           |

**Shared Hard Rules**

- **Test first**: Stage 3 always writes a failing test, sees it fail for the right reason, then writes the implementation; test titles carry `AC-N`, and `npm run guard` checks that the acceptance criteria of approved/implemented SPECs are backed by tests.
- **Spec lifecycle**: `docs/specs/<slug>/SPEC.md` describes "one change", while `docs/specs/CURRENT.md` is the living spec of "current system behavior". At Stage 6, use `npm run spec:archive -- <slug>` to archive implemented changes into `docs/specs/archive/` and write back one line of capability; later behavior changes get a new SPEC, and archives are not rewritten.
- **Human gates**: SPEC approval at Gate 1 is enforced in CI by `scripts/check-human-gate.mjs` (a PR changing `src/` needs an approved/implemented SPEC, or `**Track**: Fast` plus a regression test in the diff). Release approval stays with a human; CI also blocks placeholders, lost AC traceability, write-route guardrails and quality gates.

---

## Daily Standard Operating Rhythm (From Zero to Shipping a New Requirement)

### Step 1: Initialize the Spec Directory

```bash
npm run feature:init -- <feature-slug>
```

The command auto-generates `docs/specs/<feature-slug>/SPEC.md` and `PLAN.md` from `docs/templates/`.

### Step 2: Drive Any AI Agent with Stage Instructions

Because this repo uses the `AGENTS.md` + `.agents/skills/` cross-tool open standard, whether you use Cursor, Claude Code, Codex CLI or GitHub Copilot, you can advance with the same set of prompts:

1. **Requirements stage**:
   > Read `.agents/skills/01-spec-clarify/SKILL.md`, first ask me clarifying questions about `<requirement-description>`, converge, then write `docs/specs/<slug>/SPEC.md`. Do not write code before I confirm.
2. **Visual direction stage** (new app or core new UI):
   > Read `.agents/skills/02-ui-design-system/SKILL.md` and `docs/DESIGN_SYSTEM.md`, and based on `SPEC.md` implement only 1 core baseline reference page first, covering the Ready/Loading/Empty/Error four states; wait for my visual confirmation.
3. **Slice development stage** (recommend starting a clean new session after every 1–2 slices):
   > Read `.agents/skills/03-vertical-slice/SKILL.md` and `docs/specs/<slug>/SPEC.md`, write `PLAN.md` first, then implement Slice 1 (Zod contract -> Drizzle Schema -> API -> UI -> Vitest unit test) and get `npm run check:fast` passing.
4. **Verification loop stage**:
   > Read `.agents/skills/04-browser-verify/SKILL.md`, complete the critical-path `e2e/` cases, run `npm run gate` and `npm run verify:browser`, inspect the screenshots in `artifacts/verification/` and fix all issues.
5. **Adversarial review stage** (**be sure to start a clean session or an independent subagent**):
   > Read `.agents/skills/05-adversarial-review/SKILL.md`, and based on `git diff main...HEAD` and `docs/specs/<slug>/SPEC.md` do an independent security, logic and spec-deviation review, outputting a report by Blocker / Major / Minor.
6. **Release & compound stage**:
   > Read `.agents/skills/06-release-compound/SKILL.md`, confirm CI and Preview acceptance, and codify this round's pitfalls into ESLint / regression tests or `AGENTS.md`.

---

## Multi-Agent Parallelism Guidelines

When `SPEC.md` contains multiple mutually independent vertical slices, use Git Worktree to physically isolate directories and avoid overwriting each other in the same workspace:

```bash
git worktree add ../wt-slice-a -b feat/slice-a
git worktree add ../wt-slice-b -b feat/slice-b
```

Each worktree runs `npm run gate` and `npm run verify:browser` independently, and only after passing are they merged into the main branch one by one.

---

## Engineering Compounding Principles (Never Make the Same Mistake Twice)

Every time an issue is found at Stage 4, Stage 5 or in production, codify the lesson in the following priority order (earlier = more reliable):

1. **Machine interception**: add ESLint rules, strict TypeScript types, Zod validation, or Vitest/Playwright regression tests;
2. **Concise hard rules**: add 1 line of concise constraint to Section 4 of `AGENTS.md` (and periodically remove obsolete entries to keep the whole file lean);
3. **Stronger checklists**: update the checklist in the corresponding stage's `.agents/skills/<stage>/SKILL.md`.
