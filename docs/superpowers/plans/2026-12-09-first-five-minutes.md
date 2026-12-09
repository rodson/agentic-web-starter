# First Five Minutes Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make a stranger understand and trust this starter within five minutes: a real first screen, one working install command, a reproducible walkthrough, and a checklist for the launch actions that need the maintainer's accounts.

**Architecture:** Keep the six-stage harness untouched. Separate "public repo assets" from "files a generated app receives" with one shared exclusion/copy module used by both the CLI and the template packer, then land a README first screen backed by committed real screenshots. Everything requiring credentials (recording, deploy, npm publish, GitHub settings, launch) is delivered as a reproducible checklist with two explicit incremental patches to the first screen, not executed in this plan.

**Tech Stack:** Dependency-free Node 22 ESM CLI (`.mjs`), Vitest (`packages/**/*.test.ts`, `scripts/**/*.test.ts`), Prettier/ESLint/Next.js 16 gate, Markdown docs (English-first + zh), ffmpeg for reproducible asset generation, git/npm/GitHub as delivery channels (checklist only).

**Spec:** `docs/superpowers/specs/2026-12-09-first-five-minutes-design.md` — read it before starting; this plan argues from it.

## Global Constraints

- Node `>=22`; CLI and packer are dependency-free ESM `.mjs`; no new runtime dependencies, no static-site generator.
- Canonical install command: `npx create-agentic-web@latest my-app`. No second install path, no required flags; `create <dir>` and `adopt <dir>` remain as aliases.
- `/artifacts` is gitignored; every public binary asset must live in tracked `docs/assets/`.
- `.superpowers/` goes into `.gitignore` and into the exclusion table of every template-copy path.
- Public-only paths (excluded from generated/adopted apps): `.superpowers`, `README.md`, `README.zh-CN.md`, `CHANGELOG.md`, `CONTRIBUTING.md`, `SECURITY.md`, `docs/assets`, `docs/benchmark`, `docs/superpowers`, `docs/DEMO.md`, `docs/LAUNCH.md`, `docs/WALKTHROUGH.md`, `docs/WALKTHROUGH.zh-CN.md`.
- English-first docs; facts in `README.md`/`README.zh-CN.md` and `docs/WALKTHROUGH.md`/`docs/WALKTHROUGH.zh-CN.md` must match.
- No placeholder images, no dead links, no demo URL before deployment; first screen uses a committed real screenshot in this version.
- No fabricated benchmark numbers; no external video hosting; demo GIF is the same repo-hosted asset as the "2-minute demo".
- `npm run gate` green before every commit; `npm run verify:browser` required only for UI/route changes (this plan makes none), but run once at the end for evidence.
- Phase 0 is a direct commit + push to `origin/main` (user-approved); `**Track**: ...` and the PR human gate apply to later PRs only.
- Finish line is **builder-complete**: repo ready + checklist. `npm publish --registry https://registry.npmjs.org`, deploy, settings, recording, launch appear in the checklist only.
- Keep the repo's own philosophy: new invariants go behind a test, not only prose.

## Review Focus

1. **`adopt` / create copying starter marketing docs into user projects** — pinned by Task 2's `cli.test.ts` assertion that generated and adopted trees contain `docs/WORKFLOW.md` but not `docs/DEMO.md`, `docs/LAUNCH.md`, `docs/assets/`, or `docs/superpowers/`.
2. **Generated app README still advertising the starter** — pinned by Task 2's assertion that `<target>/README.md` lacks `npx create-agentic-web@latest my-app` and contains the generated-app title.
3. **README image pointing at gitignored `/artifacts`** — pinned by Task 5's `scripts/__tests__/public-assets.test.ts` resolving every relative image path in both READMEs against the filesystem.
4. **Bare positional target colliding with `create`/`adopt`/`--help`/`--force`** — pinned by Task 1's test that `runCli("adopt", app)` still adopts and `runCli(target, "--force")` still creates.
5. **`.superpowers/` mockups or design docs leaking into git or the npm template** — pinned by Task 0's `.gitignore` line, Task 2's exclusion assertions, and Task 5's assertion that `.gitignore` contains `.superpowers/`.

## File Map

**Create**

- `docs/superpowers/plans/2026-12-09-first-five-minutes.md` — this plan.
- `packages/create-agentic-web/template-copy.mjs` — single source of truth for exclusions + recursive filtered copy.
- `packages/create-agentic-web/generated-readme.md` — short README written into generated apps.
- `docs/assets/hero-desktop.png`, `docs/assets/hero-mobile.png` — committed copies of the two verification screenshots.
- `docs/assets/social-preview.png` — six-stage pipeline + `npm run gate` text, reproducibly generated with ffmpeg.
- `docs/WALKTHROUGH.md`, `docs/WALKTHROUGH.zh-CN.md` — 5-step gate demonstration (no agent-session claim).
- `docs/LAUNCH.md` — pitch, account-action checklist, two incremental first-screen patches, metrics.
- `docs/benchmark/.gitkeep` — home for future raw CSV/prompts; no numbers invented.
- `scripts/__tests__/public-assets.test.ts` — structural invariants for public assets and README links.

**Modify**

- `.gitignore` — add `.superpowers/`.
- `packages/create-agentic-web/index.mjs` — bare-target default create, use shared copy module, write generated README.
- `packages/create-agentic-web/pack-template.mjs` — use shared copy module.
- `packages/create-agentic-web/package.json` — `files` adds `template-copy.mjs` and `generated-readme.md`.
- `packages/create-agentic-web/__tests__/cli.test.ts` — default-create, exclusions, generated README, pack-template assertions.
- `packages/create-agentic-web/README.md`, `docs/DEMO.md`, `CONTRIBUTING.md` — canonical command + reproducible recording script + release checklist alignment.
- `README.md`, `README.zh-CN.md` — first screen, canonical command, CLI-first Quick start.
- `CHANGELOG.md` — Unreleased entries + Known limitations update.

---

### Task 1: Ship the existing work to `origin/main`

**Files:**

- Modify: `.gitignore`
- Create: `docs/superpowers/plans/2026-12-09-first-five-minutes.md` (this plan)
- Include: `docs/superpowers/specs/2026-12-09-first-five-minutes-design.md` (approved design)

**Interfaces:**

- Consumes: the 79 currently staged files; user-approved direct-push route (spec §8).
- Produces: `origin/main` containing CLI, community files, zh docs, auth slice, design doc, plan; `.superpowers/` ignored.

- [ ] **Step 1: Ignore the visual-companion scratch directory**

Add to `.gitignore` under `Misc`: `.superpowers/`.

- [ ] **Step 2: Format the two new Markdown docs, then verify the current tree before pushing**

Run: `npx prettier --write docs/superpowers/specs/2026-12-09-first-five-minutes-design.md docs/superpowers/plans/2026-12-09-first-five-minutes.md`
Then: `npm run gate`
Expected: `ALL LOCAL GATE CHECKS PASSED.` (Prettier's `format:check .` covers untracked Markdown too, so the two docs must be formatted first.)

- [ ] **Step 3: Verify the existing Playwright evidence**

Run: `npm run verify:browser`
Expected: desktop + mobile specs pass; `artifacts/verification/desktop-chromium-home.png` and `mobile-chromium-home.png` refreshed.

- [ ] **Step 4: Commit everything that is ready, then push**

```bash
git add .gitignore docs/superpowers/specs/2026-12-09-first-five-minutes-design.md docs/superpowers/plans/2026-12-09-first-five-minutes.md
git commit -m "docs: ship adoption-ready harness and first-five-minutes design"
git push origin main
```

The 79 already-staged files are included in the commit. Do not `git add -A` (would stage `.superpowers/` before ignoring it or verification artifacts).

- [ ] **Step 5: Verify parity**

Run: `git status -sb && git log --oneline -1 --decorate`
Expected: clean tracked tree, `HEAD -> main, origin/main` on the new commit; `gh` token invalid is irrelevant to `git push`.

---

### Task 2: Canonical bare install command (TDD)

**Files:**

- Test: `packages/create-agentic-web/__tests__/cli.test.ts`
- Modify: `packages/create-agentic-web/index.mjs:130-147` (`main`), `packages/create-agentic-web/index.mjs:134-140` (`--help`)
- Modify: `packages/create-agentic-web/README.md`, `docs/DEMO.md:52`, `CONTRIBUTING.md:39-41`

**Interfaces:**

- Consumes: `runCli(...args)`, `sandbox()`, `exists()` from the existing test file; `create(target, force)` / `adopt(target, force)` from `index.mjs`.
- Produces: `npx create-agentic-web@latest my-app` as the one documented command; unchanged `create`/`adopt` behavior.

- [ ] **Step 1: Write failing tests**

Append to `cli.test.ts` a `describe("default create mode", ...)` with two tests:

```ts
it("treats a bare positional target as create", () => {
  const root = sandbox();
  const target = path.join(root, "my-app");
  runCli(target);
  expect(JSON.parse(fs.readFileSync(path.join(target, "package.json"), "utf8")).name).toBe(
    "my-app"
  );
  expect(exists(target, "AGENTS.md")).toBe(true);
});

it("keeps subcommands and --force working with a bare target", () => {
  const root = sandbox();
  const app = path.join(root, "existing-app");
  fs.mkdirSync(path.join(app), { recursive: true });
  fs.writeFileSync(path.join(app, "package.json"), '{"name":"existing-app"}');
  runCli("adopt", app);
  expect(exists(root, "adopt")).toBe(false);
  expect(exists(app, "AGENTS.md")).toBe(true);
  const target = path.join(root, "forced-app");
  runCli(target, "--force");
  expect(exists(target, "AGENTS.md")).toBe(true);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm run test -- packages/create-agentic-web/__tests__/cli.test.ts`
Expected: first new test FAILs with `Unknown command '/private/.../my-app'. Use --help.`; second test FAILs on the bare `--force` target.

- [ ] **Step 3: Implement the default-create parse in `main()`**

In `index.mjs`, parse `argv` so that when the first argument is not `create`, `adopt`, `--help` or `-h`, it becomes `target` with `command = "create"`; everything else unchanged (`force` still `rest.includes("--force")`). Update the `--help` string to lead with `create-agentic-web <target-dir> [--force]` and list `create <target-dir>` / `adopt <existing-app>` as explicit forms. Make the unknown-command error keep its current wording for real unknown commands.

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm run test -- packages/create-agentic-web/__tests__/cli.test.ts`
Expected: PASS (including all pre-existing create/adopt/pack-template tests).

- [ ] **Step 5: Unify command copy**

Replace every `npx create-agentic-web@latest create ...` and `create-agentic-web create ...` occurrence in `packages/create-agentic-web/README.md`, `docs/DEMO.md`, `CONTRIBUTING.md` with the canonical bare form; keep `adopt` examples explicit. `README.md` already uses the bare form; leave its first screen for Task 5.

- [ ] **Step 6: Verify and commit**

Run: `npm run gate` → expected `ALL LOCAL GATE CHECKS PASSED.`

```bash
git add packages/create-agentic-web/index.mjs packages/create-agentic-web/__tests__/cli.test.ts packages/create-agentic-web/README.md docs/DEMO.md CONTRIBUTING.md
git commit -m "feat(cli): accept bare target as create, unify install command"
```

---

### Task 3: Shared exclusion table and clean generated-app README (TDD)

**Files:**

- Create: `packages/create-agentic-web/template-copy.mjs`, `packages/create-agentic-web/generated-readme.md`
- Modify: `packages/create-agentic-web/index.mjs`, `packages/create-agentic-web/pack-template.mjs`, `packages/create-agentic-web/package.json`
- Test: `packages/create-agentic-web/__tests__/cli.test.ts`

**Interfaces:**

- Consumes: `templateRoot` resolution and `sanitizeName()` in `index.mjs`; existing `EXCLUDE`, `isEnvLocal()`, `copyEntries()` logic in both files.
- Produces:
  - `PUBLIC_ONLY_PATHS: readonly string[]` — the exact 13 paths from Global Constraints.
  - `isExcluded(relativePath: string): boolean` — true for build/local state, `.env*` except `.env.example`, public-only paths, and anything nested under an excluded directory; accepts POSIX-style relative paths.
  - `copyFiltered(sourceRoot: string, target: string, names: string[], overwrite: boolean): { copied: number; skipped: number }` — recursive copy that filters nested entries by `isExcluded`, preserves symlinks (`dereference: false`), skips collisions unless `overwrite`.
  - `<target>/README.md` content read from `generated-readme.md` on `create`.

- [ ] **Step 1: Create the temporary public-only fixtures this task needs for a honest red**

Run: `mkdir -p docs/assets docs/benchmark docs/superpowers .superpowers && touch docs/assets/.gitkeep docs/LAUNCH.md docs/WALKTHROUGH.md docs/WALKTHROUGH.zh-CN.md`
Expected: those paths exist. Task 4 replaces the stub docs/assets with real content.

- [ ] **Step 2: Write failing tests**

Append to `cli.test.ts`:

```ts
describe("public-only assets stay out of generated projects", () => {
  it("creates a project with a generated-app README and no marketing assets", () => {
    const target = path.join(sandbox(), "clean-app");
    runCli(target);
    expect(exists(target, "docs/WORKFLOW.md")).toBe(true);
    expect(exists(target, ".agents/skills/01-spec-clarify/SKILL.md")).toBe(true);
    for (const p of [
      "docs/assets",
      "docs/superpowers",
      "docs/benchmark",
      "docs/DEMO.md",
      "docs/LAUNCH.md",
      "docs/WALKTHROUGH.md",
      ".superpowers",
      "README.zh-CN.md",
    ]) {
      expect(exists(target, p)).toBe(false);
    }
    expect(fs.readFileSync(path.join(target, "README.md"), "utf8")).toContain("Your app");
    expect(fs.readFileSync(path.join(target, "README.md"), "utf8")).not.toContain(
      "npx create-agentic-web@latest my-app"
    );
  });

  it("adopts only harness docs", () => {
    const app = path.join(sandbox(), "existing-app");
    fs.mkdirSync(app, { recursive: true });
    fs.writeFileSync(path.join(app, "package.json"), '{"name":"existing-app"}');
    runCli("adopt", app);
    expect(exists(app, "docs/WORKFLOW.md")).toBe(true);
    expect(exists(app, "docs/assets")).toBe(false);
    expect(exists(app, "docs/DEMO.md")).toBe(false);
  });

  it("packs a publishable template without public-only assets", () => {
    const output = path.join(sandbox(), "template");
    execFileSync(process.execPath, [
      path.resolve(import.meta.dirname, "../pack-template.mjs"),
      output,
    ]);
    expect(exists(output, "src/app/page.tsx")).toBe(true);
    expect(exists(output, "docs/superpowers")).toBe(false);
    expect(exists(output, "docs/assets")).toBe(false);
    expect(exists(output, ".superpowers")).toBe(false);
    expect(exists(output, "README.md")).toBe(false);
  });
});
```

- [ ] **Step 3: Run tests to verify they fail**

Run: `npm run test -- packages/create-agentic-web/__tests__/cli.test.ts -t "public-only assets"`
Expected: the create test FAILs on `exists(target, "docs/assets")` (today's copy takes all of `docs/`), the adopt test FAILs on `docs/assets`, the pack test FAILs on `docs/assets`/`README.md`, and the README assertion FAILs because generated projects currently inherit the starter pitch.

- [ ] **Step 4: Implement `template-copy.mjs`**

Create the module with the exact `PUBLIC_ONLY_PATHS`, `isExcluded`, `copyFiltered` interfaces above. Merge the existing `EXCLUDE` set (`.git`, `node_modules`, `.next`, `artifacts`, `coverage`, `test-results`, `playwright-report`, `.vercel`, `packages`, `.claude`, `.DS_Store`) and the `isEnvLocal()` rule into `isExcluded`. Recursion computes the POSIX relative path of each child before copying; `copyFiltered` returns `{copied, skipped}` counting top-level entries only, matching the CLI's existing console output.

- [ ] **Step 5: Rewire both consumers**

- `index.mjs`: remove local `EXCLUDE`/`isEnvLocal`/`copyEntries`, import `copyFiltered`, call it with `topLevelEntries()` (create) or `HARNESS_ENTRIES` (adopt); in `create()`, after writing the manifest and `docs/specs/CURRENT.md`, write `<resolved>/README.md` from `path.join(import.meta.dirname, "generated-readme.md")`.
- `pack-template.mjs`: remove local `EXCLUDE`, import `copyFiltered`, call it with `fs.readdirSync(repoRoot)`; keep the "Refusing to write inside the repository" guard and the `${copied} entries` output.
- `packages/create-agentic-web/package.json`: add `"template-copy.mjs"` and `"generated-readme.md"` to `files`.

- [ ] **Step 6: Write `generated-readme.md`**

Short app-facing README: title `# Your app`, one line that it was created from Agentic Web Starter (link `https://github.com/rodson/agentic-web-starter`), the commands `npm install`, `npm run dev`, `npm run gate`, `npm run verify:browser`, `npm run feature:init -- <slug>`, and a pointer to `AGENTS.md` / `docs/WORKFLOW.md`. No marketing pitch, no `npx create-agentic-web@latest my-app`.

- [ ] **Step 7: Run tests to verify they pass**

Run: `npm run test -- packages/create-agentic-web/__tests__/cli.test.ts`
Expected: PASS for all create/adopt/pack-template/default-create tests.

- [ ] **Step 8: Verify and commit**

Run: `npm run gate` → expected `ALL LOCAL GATE CHECKS PASSED.`

```bash
git add packages/create-agentic-web/ .gitignore docs/assets/.gitkeep docs/LAUNCH.md docs/WALKTHROUGH.md docs/WALKTHROUGH.zh-CN.md
git commit -m "feat(cli): share template exclusions and give generated apps their own README"
```

---

### Task 4: Real assets, reproducible recording script, walkthrough, launch checklist

**Files:**

- Create: `docs/assets/hero-desktop.png`, `docs/assets/hero-mobile.png`, `docs/assets/social-preview.png`, `docs/benchmark/.gitkeep`
- Modify: `docs/assets/.gitkeep` (delete once real assets exist), `docs/DEMO.md`, `docs/LAUNCH.md` (replace placeholder), `docs/WALKTHROUGH.md`, `docs/WALKTHROUGH.zh-CN.md` (replace placeholders)

**Interfaces:**

- Consumes: `artifacts/verification/desktop-chromium-home.png`, `artifacts/verification/mobile-chromium-home.png` from Task 1's `npm run verify:browser`; the shared exclusion table from Task 3.
- Produces: `docs/assets/hero-desktop.png` (README hero image path), `docs/assets/hero-mobile.png`, `docs/assets/social-preview.png`, `docs/WALKTHROUGH.md` + zh, `docs/LAUNCH.md`.

- [ ] **Step 1: Commit the two real screenshots**

Run: `cp artifacts/verification/desktop-chromium-home.png docs/assets/hero-desktop.png && cp artifacts/verification/mobile-chromium-home.png docs/assets/hero-mobile.png && rm docs/assets/.gitkeep`
Verify: `file docs/assets/hero-desktop.png docs/assets/hero-mobile.png` reports PNG image data for both.

- [ ] **Step 2: Generate the social preview reproducibly**

Produce `docs/assets/social-preview.png` by overlaying the text `spec → design → slice → verify → review → release` and `npm run gate` on `docs/assets/hero-desktop.png` with a single ffmpeg `drawtext` chain (1280×640 crop/scale + two `drawtext` filters). Record that exact command in `docs/LAUNCH.md` so it can be regenerated. Verify: `file docs/assets/social-preview.png` reports PNG image data.

- [ ] **Step 3: Make `docs/DEMO.md` reproducible**

Keep the existing 90–150 s script and benchmark protocol; add (a) the exact ordered command list for the recording, using `npx create-agentic-web@latest demo-app`, (b) five shot timestamps/labels matching the spec's goal 2 sequence (Agent 反问 → `guard` 变红 → `gate` 变绿 → 浏览器截图 → living spec), (c) the ffmpeg command that converts the capture into `docs/assets/demo.gif`, and (d) a line stating the GIF replaces `docs/assets/hero-desktop.png` in README after recording.

- [ ] **Step 4: Write `docs/WALKTHROUGH.md` and `docs/WALKTHROUGH.zh-CN.md`**

Five numbered steps, each with: one command, the artifact it produces, the gate/evidence to look at, and a relative link to `docs/assets/hero-desktop.png` or `../artifacts`-free evidence. Fixed commands: `npx create-agentic-web@latest my-app`, `cd my-app && npm install`, `npm run feature:init -- <slug>`, `npm run guard`, `npm run gate`, `npm run verify:browser`, `npm run spec:archive -- <slug>`. End state: `/api/health` green, desktop/mobile screenshots, updated `docs/specs/CURRENT.md`. State explicitly that the "Agent 反问 → SPEC" part is shown in the demo recording and is not reproduced by this 5-minute gate exercise. Both files carry the same steps and command strings.

- [ ] **Step 5: Write `docs/LAUNCH.md`**

Sections, in order:

1. `30-second pitch` — one English paragraph + one Chinese paragraph.
2. `Account actions (do in this order)` — numbered checklist: record demo per `docs/DEMO.md` → deploy the existing app (Vercel GitHub import preferred; GitHub Pages static snapshot fallback labeled "静态预览，不是运行中的应用") → `npm run cli:pack`, clean-dir `npx create-agentic-web@latest --help` and `npx create-agentic-web@latest smoke-app`, then `npm publish --registry https://registry.npmjs.org` → GitHub settings (Template repository, topics, social preview upload from `docs/assets/social-preview.png`, Discussions, private vulnerability reporting, issue/PR templates) → `v0.1.0` tag + CHANGELOG release notes → launch post with real assets.
3. `Two first-screen patches` — exact instructions: replace the `docs/assets/hero-desktop.png` image line in `README.md`/`README.zh-CN.md` with `docs/assets/demo.gif`; add the deployed demo URL as the first entry link in both READMEs. No placeholders before these exist.
4. `Benchmark` — pointer to `docs/DEMO.md` protocol; place raw CSV + exact prompts in `docs/benchmark/`; "no data, no numbers".
5. `Metrics` — star count, npm weekly downloads, demo site visits (observation only).
6. `Social preview regeneration` — the ffmpeg command from Step 2.

- [ ] **Step 6: Verify and commit**

Run: `npm run format` then `npm run gate` → expected `ALL LOCAL GATE CHECKS PASSED.`

```bash
git add docs/assets docs/benchmark docs/DEMO.md docs/LAUNCH.md docs/WALKTHROUGH.md docs/WALKTHROUGH.zh-CN.md
git commit -m "docs: add real demo assets, walkthrough, and launch checklist"
```

---

### Task 5: README first screen (TDD)

**Files:**

- Test: `scripts/__tests__/public-assets.test.ts`
- Modify: `README.md`, `README.zh-CN.md`, `CONTRIBUTING.md`

**Interfaces:**

- Consumes: `docs/assets/hero-desktop.png`, `docs/WALKTHROUGH.md`, `docs/WALKTHROUGH.zh-CN.md`, canonical command from Task 2, checklist from Task 4.
- Produces: a first screen whose only install command is `npx create-agentic-web@latest my-app`, whose image resolves to a tracked file, and whose links point to existing docs.

- [ ] **Step 1: Write the failing invariant test**

Create `scripts/__tests__/public-assets.test.ts` with Vitest (`import { describe, expect, it } from "vitest"`, `node:fs`, `node:path`; `const repo = (p: string) => path.resolve(import.meta.dirname, "../..", p);`). Tests:

```ts
it("tracks all public image assets and ignores scratch dirs", () => {
  expect(fs.existsSync(repo("docs/assets/hero-desktop.png"))).toBe(true);
  expect(fs.existsSync(repo("docs/assets/hero-mobile.png"))).toBe(true);
  expect(fs.existsSync(repo("docs/assets/social-preview.png"))).toBe(true);
  expect(fs.readFileSync(repo(".gitignore"), "utf8")).toContain(".superpowers/");
});

it("resolves every relative image in both READMEs", () => {
  for (const name of ["README.md", "README.zh-CN.md"]) {
    const md = fs.readFileSync(repo(name), "utf8");
    const images = [...md.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
    expect(images.length).toBeGreaterThan(0);
    for (const src of images) {
      if (/^https?:/.test(src)) continue;
      expect(fs.existsSync(repo(src)), `${name}: ${src}`).toBe(true);
    }
  }
});

it("keeps one canonical install command and no premature demo URL", () => {
  for (const name of ["README.md", "README.zh-CN.md"]) {
    const md = fs.readFileSync(repo(name), "utf8");
    expect(md).toContain("npx create-agentic-web@latest my-app");
    expect(md).not.toContain("create smoke-app");
    expect(md).not.toContain("demo.agentic-web.dev");
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- scripts/__tests__/public-assets.test.ts`
Expected: FAIL on "resolves every relative image" (`images.length` is 0 today) and/or the canonical command / `create smoke-app` assertions in `README.zh-CN.md`.

- [ ] **Step 3: Rewrite `README.md` first screen**

Order fixed by spec §5 Phase 3: `# Agentic Web Starter` + badges → one-sentence value → one-sentence difference from `create-next-app` → `npx create-agentic-web@latest my-app` in a single fenced bash block (the only install path) → `![...](docs/assets/hero-desktop.png)` → entry links (`docs/WALKTHROUGH.md` as "5-minute walkthrough", `README.zh-CN.md` as 中文; no demo URL) → `What you get` (3 bullets: executable rules, six-stage workflow, runnable full-stack slice) → existing six-stage table → `Quick start` rewritten as CLI-first (`cd my-app`, `npm install`, `npm run gate`, optional `npm run dev`), with clone-the-repo instructions moved to `CONTRIBUTING.md`. Keep `Stack`, `Environment`, `Machine-enforced invariants`, `Community` sections intact, dropping any now-duplicated commands.

- [ ] **Step 4: Sync `README.zh-CN.md`**

Same first-screen structure and all factual changes in Chinese; same canonical command string, same `docs/assets/hero-desktop.png` image, same walkthrough/zh links, no `create smoke-app`, no `demo.agentic-web.dev`. Keep its existing deeper sections (环境变量与认证等) intact.

- [ ] **Step 5: Run test to verify it passes**

Run: `npm run test -- scripts/__tests__/public-assets.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 6: Verify and commit**

Run: `npm run format` then `npm run gate` → expected `ALL LOCAL GATE CHECKS PASSED.`

```bash
git add README.md README.zh-CN.md CONTRIBUTING.md scripts/__tests__/public-assets.test.ts
git commit -m "docs: land a first screen backed by real assets and one install command"
```

---

### Task 6: Release notes, checklist alignment, final verification

**Files:**

- Modify: `CHANGELOG.md`, `docs/DEMO.md`

**Interfaces:**

- Consumes: everything from Tasks 1–5.
- Produces: accurate `Unreleased` notes / Known limitations; a launch checklist that reflects what actually exists.

- [ ] **Step 1: Update `CHANGELOG.md`**

Add to `Unreleased → Added`: bare-target CLI, generated-app README, shared template exclusions, committed demo assets, `docs/WALKTHROUGH.md`(+zh), `docs/LAUNCH.md`, README first screen. In `Known limitations`, replace the "demo video and benchmark results not included" wording with the precise state: assets and reproducible protocol are included; recording, deploy, publish, settings and benchmark CSV are maintainer actions listed in `docs/LAUNCH.md`; keep the npm-not-published/template-toggle and `npm audit` items.

- [ ] **Step 2: Align `docs/DEMO.md` launch checklist**

Tick only items now true (English-first README with Chinese translation, community files, issue templates, reproducible demo protocol, CLI in repo). Leave account-bound items unticked and add one line pointing to `docs/LAUNCH.md` as the ordered checklist. Keep the "no fabricated numbers" wording.

- [ ] **Step 3: Run the full verification suite**

Run: `npm run gate` → expected `ALL LOCAL GATE CHECKS PASSED.`
Run: `npm run verify:browser` → expected Playwright desktop + mobile pass.
Run: `npm run cli:pack /tmp/aws-template-check && test ! -e /tmp/aws-template-check/docs/assets && test ! -e /tmp/aws-template-check/docs/superpowers && test ! -e /tmp/aws-template-check/.superpowers` → expected exit 0.

- [ ] **Step 4: Verify the handoff state**

Run: `git status --short && git log --oneline -6`
Expected: no unintended untracked files (`artifacts/`, `.superpowers/`, `/tmp` bundle outside repo are ignored/outside); six commits on `main`, including the Phase 0 push.

- [ ] **Step 5: Commit and push**

```bash
git add CHANGELOG.md docs/DEMO.md
git commit -m "docs: align changelog and launch checklist with shipped assets"
git push origin main
```

Expected: CI's `gate-and-e2e` workflow green on `main`.

---

## Execution Notes

- Commit messages end with the session's required attribution lines.
- Do not run any step from `docs/LAUNCH.md`'s account-action checklist during this plan; deliver it.
- If `npm run format` changes files outside a task's file list, include them in that task's commit only when they are formatting-only changes to files the task owns.
