# Launch Checklist

Everything in the repository is ready; the steps below need the maintainer's accounts. Do them **in this order** and never add a placeholder image or a dead demo URL to the README before the real asset exists.

## 1. 30-second pitch

**EN** — Most starter kits ship a stack; Agentic Web Starter ships the harness around it. `AGENTS.md`, six on-demand stage skills and executable gates (`npm run guard`, `npm run gate`, `npm run verify:browser`) turn "chat until it looks right" into a repeatable pipeline: spec → design → vertical slice → real-browser verification → independent review → release. One command to start, no database or secret required for the first green build.

**中文** — 大多数脚手架给你一套技术栈，这个项目给你的是围绕技术栈的护栏：`AGENTS.md`、六个按需加载的阶段技能、可执行的门禁（`npm run guard` / `npm run gate` / `npm run verify:browser`），把「聊到看起来对」变成 spec → 设计 → 垂直切片 → 真实浏览器验收 → 独立审查 → 发布的可复现流程。一条命令开始，首次跑绿不需要数据库和密钥。

## 2. Account actions (do in this order)

1. **Record the demo.** Follow [DEMO.md](./DEMO.md) §1 from a clean clone (the local CLI works before publishing). Produce `docs/assets/demo.gif` with the documented ffmpeg command. Recording comes first so no published command is shown failing on camera.
2. **Deploy the existing app.** Import this GitHub repo into Vercel (no extra config, no CLI needed); the current `src/app/page.tsx` is the interactive six-stage workbench. Record the demo URL and take hero/pipeline screenshots from the **live** page. Fallback when no hosting account is available: GitHub Pages hosting a static snapshot of the homepage, explicitly labeled "静态预览，不是运行中的应用" (static preview, not the running app).
3. **Publish the CLI, then verify it.**
   ```bash
   npm run cli:pack
   npm publish packages/create-agentic-web --registry https://registry.npmjs.org
   npx create-agentic-web@latest --help          # in a clean directory
   npx create-agentic-web@latest smoke-app      # in a clean directory
   ```
   The npm registry on this machine is a mirror, so `--registry` is required; npm login is yours. Verification comes **after** publishing because `npx` resolves the published package. Remove `smoke-app` afterwards.
4. **GitHub repository settings.** Enable **Template repository**; add topics `nextjs`, `ai-agents`, `starter-kit`, `agentic-engineering`, `drizzle`, `shadcn-ui`, `playwright`, `claude-code`; upload [social-preview.png](assets/social-preview.png); enable Discussions and private vulnerability reporting; verify issue/PR templates render; set homepage/description to the demo URL and the pitch.
5. **Tag the release.** `v0.1.0`, paste the release notes from `CHANGELOG.md`, update "Known limitations".
6. **Publish the launch post** with the real recording, the live demo link and the benchmark CSV if you ran the protocol. Channels and copy order are yours.

## 3. Two first-screen patches

Only after steps 1 and 2 above are real:

1. In `README.md` **and** `README.zh-CN.md`, replace the image line `docs/assets/hero-desktop.png` with `docs/assets/demo.gif`. Keep the mobile screenshot reference intact.
2. Add the deployed demo URL as the **first** entry link in both READMEs (before the 5-minute walkthrough link), labeled "Live demo" / "在线 demo".

Re-run `npm run gate` after both patches; `scripts/__tests__/public-assets.test.ts` verifies that every README image resolves and that no premature demo URL exists.

## 4. Benchmark

Use the [DEMO.md §2](./DEMO.md) protocol (≥5 runs per arm, same model/prompt, pre-registered "done" criteria). Put the raw CSV and the exact prompts in [`docs/benchmark/`](benchmark/). **No data, no numbers**: do not claim significance from small samples and do not publish invented results.

## 5. Metrics (observation only)

GitHub star count, npm weekly downloads for `create-agentic-web`, demo site visits, and issue/PR counts. These measure the launch; they are not features.

## 6. Social preview regeneration

[`assets/social-preview.png`](assets/social-preview.png) is generated from the committed desktop screenshot (1280×640 crop, six-stage pipeline + `npm run gate`). Regenerate after the reference page changes:

```bash
ffmpeg -hide_banner -loglevel error -y -i docs/assets/hero-desktop.png \
  -vf "crop=1280:640:0:0,drawtext=fontfile=/System/Library/Fonts/Supplemental/Arial.ttf:text='spec → design → slice → verify → review → release':fontcolor=white:fontsize=32:box=1:boxcolor=black@0.75:boxborderw=12:x=(w-text_w)/2:y=90,drawtext=fontfile=/System/Library/Fonts/Supplemental/Arial.ttf:text='npm run gate':fontcolor=white:fontsize=48:box=1:boxcolor=black@0.75:boxborderw=12:x=(w-text_w)/2:y=440" \
  -frames:v 1 docs/assets/social-preview.png
```
