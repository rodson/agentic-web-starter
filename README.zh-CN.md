# Agentic Web Starter

> 英文 [README.md](./README.md) 为项目主文档（English-first）；本中文版便于快速上手，若与主文档不一致，以英文版为准。

**用 AI 编码 Agent 交付全栈 Web 应用，走一条可检查、可验收的流程**：需求澄清 → 视觉基准 → 垂直切片 → 真实浏览器验证 → 独立对抗审查 → 发布与工程复利，规则由脚本和 CI 执行，不靠「聊到看起来对」。

`create-next-app` 给你一套技术栈，这个项目给你的是围绕技术栈的护栏：`AGENTS.md`、六个按需加载的阶段技能，以及决定「什么时候算做完」的可执行门禁。

```bash
npx create-agentic-web@latest my-app
```

[5 分钟跟着做](./docs/WALKTHROUGH.zh-CN.md) · [English README](./README.md) · [演示与基准协议](./docs/DEMO.md)

![由真实浏览器验证生成的六阶段流程工作台](docs/assets/hero-desktop.png)

## 你会得到什么

- **可执行的铁律**：ESLint 禁止 Next.js 16 违规路由导出与硬编码色值；`npm run guard` 检查写接口护栏、SPEC 占位符、`AC-N` 追溯和技能软链接；`npm run gate` 跑 format、lint、typecheck、测试与构建。
- **可伸缩的六阶段流程**：跨 Agent 的 `AGENTS.md` + `.agents/skills/` 可用于 Cursor、Claude Code、Codex CLI 与 Copilot；按风险选 `full` / `standard` / `fast` 档，每档都要求新鲜的验收证据。
- **可运行的全栈切片**：Zod 契约 → Drizzle schema → 已提交迁移 → 有护栏的 Route Handler → 可选认证 → owner-scoped 查询 → Vitest 与 E2E。照抄模式，删掉示例即可。

---

## 快速开始

```bash
cd my-app
npm install
npm run gate            # Prettier -> ESLint -> next typegen + tsc -> Vitest(含铁律检查) -> next build
npm run dev             # 可选：http://127.0.0.1:41731（GET /api/health）
```

首次跑绿不需要数据库、密钥或 Docker。PR 还必须通过：

```bash
npm run guard           # 单独快速检查：写接口护栏 / SPEC 占位符 / .claude skills 链接
npm run verify:browser  # 启动构建产物，使用 Playwright 执行桌面(1280x800) + 移动(390x844)真实浏览器验收
```

> 首次在无系统 Chrome 的机器上跑 E2E 前，执行 `npx playwright install chromium`。
>
> `verify:browser` 默认先重新构建生产产物，并在专用端口 `41732` 上启动，绝不会复用 `41731` 的 dev server；多 worktree 并行时用 `PLAYWRIGHT_PORT=<free-port> npm run verify:browser` 隔离。CI 中 `npm run gate` 刚构建过，可用 `PLAYWRIGHT_SKIP_BUILD=1` 复用该产物。

### 在已有 Next.js 应用里接入护栏

```bash
npx create-agentic-web@latest adopt .
```

只叠加 `AGENTS.md`、技能、文档、脚本、CI 与配置模板，不加 `--force` 不覆盖任何已有文件。CLI 源码在 `packages/create-agentic-web`，从克隆开发 CLI 的说明见 [CONTRIBUTING.md](./CONTRIBUTING.md)。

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

- 表结构定义：`src/db/schema.ts`（含 Better Auth 核心表与 `notes` 归属校验示例表）
- 惰性连接客户端：`src/db/index.ts`（`server-only`，通过 `src/env.ts` 读取 `DATABASE_URL`，无硬编码凭据）
- 已提交的初始迁移：`drizzle/`（本地与 CI 使用同一份 SQL）
- 常用命令：

```bash
npm run db:up         # 启动本地 PostgreSQL（需要 Docker）
npm run db:down       # 停止本地 PostgreSQL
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
├── .claude/skills/                  # 指向 .agents/skills/ 的 6 个软链接
├── .mcp.example.json                # 最小化可选 MCP 接入样例（CLI 优先原则）
├── docker-compose.yml               # 本地 PostgreSQL（npm run db:up）
├── drizzle/                         # 已提交的 SQL 迁移与 schema 快照
├── .agents/skills/                  # 6 个阶段化标准技能（SKILL.md）
├── docs/
│   ├── WORKFLOW.md                  # 面向人的 6 阶段 SOP
│   ├── DESIGN_SYSTEM.md             # 无设计稿视觉规范与反“AI 味”约束
│   ├── templates/                   # SPEC / PLAN / REVIEW_REPORT 模板
│   └── specs/                       # 业务功能规约目录（feature:init 自动生成）
├── scripts/
│   ├── init-feature.sh              # 一键初始化功能规约目录
│   ├── gate.sh                      # 本地 5 步强门禁脚本
│   ├── sync-agent-skills.sh         # 重建 .claude/skills 软链接
│   ├── repo-guard.ts                # 铁律检查的纯函数
│   ├── verify-browser.sh            # Playwright 双端浏览器验收与截图脚本
│   └── __tests__/                   # 铁律回归测试（npm run guard）
├── e2e/                             # 真实浏览器 E2E：页面烟雾 + API 护栏
├── .github/
│   ├── PULL_REQUEST_TEMPLATE.md     # 强制附带 Spec、门禁与截图证据的 PR 模板
│   └── workflows/ci.yml             # GitHub Actions 自动门禁流水线
└── src/
    ├── app/                         # Next.js 16 App Router（首页基准工作台 + /api/health + /api/auth/*）
    ├── components/ui/               # shadcn/ui 原语组件
    ├── components/workflow/         # 6 阶段工作流看板与四态参考组件
    ├── contracts/                   # Zod 强类型契约 + 单元测试
    ├── db/                          # Drizzle ORM Schema 与惰性客户端（server-only）
    ├── env.ts                       # Zod 环境变量契约
    └── lib/                         # security.ts / auth.ts / authz.ts / auth-client.ts
```

---

## 外部工作流插件的兼容性

本仓库不依赖 GitHub Spec Kit、OpenSpec 或 Superpowers，也不要求你卸载它们。若你的 Agent 已安装此类插件，`AGENTS.md` 与 `.agents/skills/` 仍是唯一事实来源：需求分析产出写入 `docs/specs/<slug>/SPEC.md`，TDD、调试与独立审查结果归入阶段 3–5 的退出门禁，且不得跳过 `npm run gate` / `npm run verify:browser`。完整优先级规则见 `AGENTS.md` 第 5 节。

## 许可证

[MIT](./LICENSE)

---

## 环境变量与认证（可选）

- `src/env.ts` 是启动时的 Zod 环境契约：非法 `DATABASE_URL`（非 postgres 协议）、未知 `NODE_ENV`、短于 32 字符的 `BETTER_AUTH_SECRET` 会立即报错，且不会打印连接串。
- 认证使用 **Better Auth（email/password + Drizzle adapter）**，仅在 `DATABASE_URL` 与 `BETTER_AUTH_SECRET` 同时配置时启用；因此新克隆的仓库无需数据库或密钥也能构建与运行。
- 启用方式：`npm run db:up && npm run db:migrate`，在 `.env.local` 中设置 `DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_dev`、`BETTER_AUTH_SECRET=$(openssl rand -base64 32)` 和 `BETTER_AUTH_URL`。
- 处理器挂载于 `/api/auth/[...all]`；客户端入口为 `src/lib/auth-client.ts`。`/api/example/notes` 是可删除的参考切片，演示完整链路：`validateSameOriginWrite` → Zod 契约 → `getSessionUserId` → 归属校验（`src/lib/authz.ts`）→ owner-scoped Drizzle 查询，用于防止 IDOR。
- CI 使用 `services.postgres` 应用 `drizzle/` 迁移并注入仅用于 CI 的演示密钥。

## 机器可执行的铁律

`AGENTS.md` 不是仅供阅读的文档：ESLint 的 `no-restricted-syntax` 禁止 Next.js 16 route segment config 导出与硬编码 hex 色值；`npm run guard`（Vitest）扫描 `src/app/**/route.ts` 的写接口护栏、`docs/specs/**/SPEC.md` 的 `TBD`/占位符，以及 6 个 `.claude/skills/*` 软链接是否指向 `.agents/skills/`。新踩坑应优先补成检查，再写文档。

## 跨 Agent 技能发现

`.agents/skills/` 是唯一事实来源；仓库已提交 `.claude/skills/` 下的 6 个软链接，让 Claude Code 能直接发现这些技能。在不支持软链接的环境克隆后运行 `npm run agents:sync` 重建即可。
