# 5 分钟跟着做

在一个全新项目里复现这套门禁。这是**门禁演练**，不是完整的 Agent 会话：「Agent 反问 → SPEC.md」那一段在[演示录屏](./DEMO.md)里展示，5 分钟复刻不了完整会话。

## 1. 创建应用

```bash
npx create-agentic-web@latest my-app
```

产物：`my-app/`，含 `AGENTS.md`、`.agents/skills/`、`docs/`、`scripts/` 和一份简短的[应用 README](../packages/create-agentic-web/generated-readme.md)。证据：新项目里没有 `.git`、`node_modules`、`.env.local`、`docs/assets/`、`docs/superpowers/`。

## 2. 安装并跑通基线

```bash
cd my-app && npm install
```

然后运行 `npm run gate`。产物：format → lint → typecheck → tests → build 全绿。证据：全新克隆、不配数据库和密钥也能看到 `ALL LOCAL GATE CHECKS PASSED.`。

## 3. 起一个功能 spec

```bash
npm run feature:init -- my-first-feature
```

产物：由模板生成的 `docs/specs/my-first-feature/SPEC.md` 与 `PLAN.md`，状态为 `- **Status**: Draft`，且没有未替换的占位符（init 脚本会替换 `<slug>`、`<Feature Title>`、`<YYYY-MM-DD>`）。证据：新 spec 上 `npm run guard` 通过；往 SPEC 里写一个 `TBD`，看它报 "contains TBD/TODO marker"，再删掉。

## 4. 证明门禁能抓到错误

```bash
npm run guard
```

产物：guard 报告。证据：临时从一个写接口里删掉 `validateSameOriginWrite`，看 `npm run guard` 变红；恢复后再看它变绿。这就是[演示录屏](./DEMO.md)的第 2 个镜头。

## 5. 真实浏览器验收并闭环

```bash
npm run verify:browser
```

然后闭环：把 SPEC 的状态改成 `- **Status**: Implemented`，确认每个 `AC-N` 都出现在测试标题里（已实现 spec 会由 `npm run guard` 检查追溯），再跑一次 `npm run guard`，最后执行 `npm run spec:archive -- my-first-feature`。产物：`e2e/*.spec.ts` 全绿、`artifacts/verification/` 的桌面/移动截图（仓库里提交了[桌面](assets/hero-desktop.png)、[移动](assets/hero-mobile.png)与[完整页面](assets/workbench-full.png)参考副本）、`GET /api/health` 返回 200、更新后的 `docs/specs/CURRENT.md`。

下一步：让你的 Agent 读 `.agents/skills/01-spec-clarify/SKILL.md` 并反问你，然后按 [WORKFLOW.md](./WORKFLOW.md) 走六阶段。

[English](./WALKTHROUGH.md)
