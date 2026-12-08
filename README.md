# Agentic Web Starter

一套基于业界开放标准搭建的 **可复用 AI Agent Web 开发工程模板**，将「需求澄清 -> 视觉基准 -> 垂直切片开发 -> 真实浏览器验证 -> 独立对抗审查 -> 部署与工程复利」固化为仓库内可执行的规范、技能、脚本与 CI 门禁。

- **跨 Agent 通用**：根目录 `AGENTS.md`（单一事实来源）+ `.agents/skills/`（按需加载的 6 阶段标准技能）+ `CLAUDE.md` 兼容指针，可直接在 Cursor、Claude Code、Codex CLI、GitHub Copilot 等工具中无缝复用。
- **开箱即用技术栈**：Next.js 16（App Router）+ React 19 + TypeScript（strict）+ Tailwind CSS v4 + `shadcn/ui`（`@base-ui/react`）+ Zod + Drizzle ORM（PostgreSQL）+ ESLint & Prettier + Vitest + Playwright。

---

## 快速开始

### 1. 安装依赖并本地启动

```bash
npm install
cp .env.example .env.local   # 如需连接 PostgreSQL，在 .env.local 中填入 DATABASE_URL
npm run dev
```

开发服务器默认监听 `http://127.0.0.1:41731`（健康检查端点：`GET /api/health`）。

### 2. 跑通完整本地验收门禁

```bash
npm run gate            # Prettier 检查 -> ESLint -> next typegen + tsc -> Vitest -> next build
npm run verify:browser  # 启动构建产物，使用 Playwright 执行桌面(1280x800) + 移动(390x844)真实浏览器验收
```

> 首次在无系统 Chrome 的机器上跑 E2E 前，执行 `npx playwright install chromium`。

---

## 固定 6 阶段开发流程

详细操作指南见 [`docs/WORKFLOW.md`](./docs/WORKFLOW.md)，视觉约束见 [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md)。

| 阶段                       | 技能路径                                        | 核心产出物                                      | 退出门禁                                       |
| :------------------------- | :---------------------------------------------- | :---------------------------------------------- | :--------------------------------------------- |
| **01. 需求规约与契约**     | `.agents/skills/01-spec-clarify/SKILL.md`       | `docs/specs/<slug>/SPEC.md`                     | 无 `TBD`/`TODO`，通过人工门禁 1                |
| **02. 视觉系统与基准页**   | `.agents/skills/02-ui-design-system/SKILL.md`   | `docs/DESIGN_SYSTEM.md` + 1 个基准参考页        | 语义 Token、四态、双端布局，通过人工门禁 2     |
| **03. 规划与垂直切片**     | `.agents/skills/03-vertical-slice/SKILL.md`     | `docs/specs/<slug>/PLAN.md` + 切片代码 + Vitest | `npm run check:fast` 与 `npm run test` 全绿    |
| **04. 自动化与浏览器闭环** | `.agents/skills/04-browser-verify/SKILL.md`     | `e2e/*.spec.ts` + 截图证据                      | `npm run gate` & `npm run verify:browser` 全绿 |
| **05. 独立对抗审查**       | `.agents/skills/05-adversarial-review/SKILL.md` | 新上下文审查结论（`REVIEW_REPORT.md`）          | 0 Blocker 安全/逻辑/Spec 问题并重跑阶段 4      |
| **06. 部署与工程复利**     | `.agents/skills/06-release-compound/SKILL.md`   | 绿色 CI + Preview 探活 + 经验回写               | CI/Preview 通过，踩坑沉淀为护栏                |

### 落地一个新功能（或开始你的新 Web 应用）

1. 运行初始化命令生成规约与计划骨架：

```bash
npm run feature:init -- my-first-feature
```

2. 让你的 AI Agent 按阶段读取 `.agents/skills/01-spec-clarify/SKILL.md` 开始反向澄清与写 `SPEC.md`。
3. 视觉与首版切片确认后，将示例首页 `src/app/page.tsx` 替换为你的真实业务入口，并按需扩展 `src/db/schema.ts` 与 `src/contracts/`。

---

## 数据库（Drizzle ORM + PostgreSQL）

- 表结构定义：`src/db/schema.ts`
- 惰性连接客户端：`src/db/index.ts`（仅从 `process.env.DATABASE_URL` 读取，无硬编码凭据）
- 常用命令：

```bash
npm run db:generate   # 根据 src/db/schema.ts 生成 SQL 迁移
npm run db:migrate    # 执行数据库迁移（需配置 DATABASE_URL）
npm run db:push       # 开发环境快速同步 Schema
npm run db:studio     # 打开 Drizzle Studio 可视化检查数据
```

---

## 目录结构

```text
.
├── AGENTS.md                        # 跨 Agent 核心铁律与工作流索引（<= 150 行）
├── CLAUDE.md                        # Claude Code 兼容指针
├── .mcp.example.json                # 最小化可选 MCP 接入样例（CLI 优先原则）
├── .agents/skills/                  # 6 个阶段化标准技能（SKILL.md）
├── docs/
│   ├── WORKFLOW.md                  # 面向人的 6 阶段 SOP
│   ├── DESIGN_SYSTEM.md             # 无设计稿视觉规范与反“AI 味”约束
│   ├── templates/                   # SPEC / PLAN / REVIEW_REPORT 模板
│   └── specs/                       # 业务功能规约目录（feature:init 自动生成）
├── scripts/
│   ├── init-feature.sh              # 一键初始化功能规约目录
│   ├── gate.sh                      # 本地 5 步强门禁脚本
│   └── verify-browser.sh            # Playwright 双端浏览器验收与截图脚本
├── e2e/smoke.spec.ts                # 真实浏览器 E2E 烟雾与布局守卫
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md     # 强制附带 Spec、门禁与截图证据的 PR 模板
│   └── workflows/ci.yml             # GitHub Actions 自动门禁流水线
└── src/
    ├── app/                         # Next.js 16 App Router（首页基准工作台 + /api/health）
    ├── components/ui/               # shadcn/ui 原语组件
    ├── components/workflow/         # 6 阶段工作流看板与四态参考组件
    ├── contracts/                   # Zod 强类型契约 + 单元测试
    ├── db/                          # Drizzle ORM Schema 与客户端封装
    └── lib/security.ts              # 跨站写请求（Sec-Fetch-Site）与安全 URL 护栏
```
