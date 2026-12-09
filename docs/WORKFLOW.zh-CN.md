# Agentic Web 开发固定工作流（6 阶段 SOP）

本文档面向人类开发者与技术负责人，与根目录 `AGENTS.md` 及 `.agents/skills/` 配套使用。目标是把 AI Agent 开发 Web 应用从“随缘对话生成”固化为**可重复、可验收、可回滚、可持续复利**的工程流水线。

---

## 阶段总览与退出门禁

| 阶段                  | 执行主责        | 对应 Skill                                      | 必须产出的文件                                       | 退出门禁（Exit Gate）                                                   | 人工门禁（Human Gate）                        |
| :-------------------- | :-------------- | :---------------------------------------------- | :--------------------------------------------------- | :---------------------------------------------------------------------- | :-------------------------------------------- |
| **1. 需求与契约**     | 人 + Agent      | `.agents/skills/01-spec-clarify/SKILL.md`       | `docs/specs/<slug>/SPEC.md`                          | 无 `TBD`/`TODO`；明确 Non-goals、数据契约、垂直切片与验收标准           | **必须人工审批** `SPEC.md` 后再进入开发       |
| **2. 视觉与基准页**   | Agent + 人      | `.agents/skills/02-ui-design-system/SKILL.md`   | 更新 `docs/DESIGN_SYSTEM.md` + 1 个基准参考页        | 语义 Token 一致、覆盖四态与桌面/移动端、无“AI 模板味”                   | **必须人工验收基准页**后再批量铺开其他页面    |
| **3. 垂直切片开发**   | Agent           | `.agents/skills/03-vertical-slice/SKILL.md`     | `docs/specs/<slug>/PLAN.md` + 业务切片 + Vitest 单测 | Zod -> Drizzle -> API -> UI 贯通，小步提交，`npm run check:fast` 全绿   | 审阅高风险 Schema / 权限方案                  |
| **4. 自动验证闭环**   | Agent           | `.agents/skills/04-browser-verify/SKILL.md`     | 门禁输出 + 截图 + `e2e/*.spec.ts`                    | `npm run gate` 与 `npm run verify:browser` 全绿（0 Console/网络异常）   | 无需人工重复跑基础回归                        |
| **5. 独立对抗审查**   | 独立 Agent + 人 | `.agents/skills/05-adversarial-review/SKILL.md` | 审查结论（参考 `REVIEW_REPORT.md`）                  | **必须新开干净上下文**；0 Blocker 安全/逻辑/Spec 缺陷；修复后重跑阶段 4 | 人工重点复核鉴权、资金/写操作、迁移与交互体验 |
| **6. 部署与工程复利** | CI + 人 + Agent | `.agents/skills/06-release-compound/SKILL.md`   | Preview URL + 规则/测试回写                          | CI 全绿 + Preview `/api/health` 与主路径通过 + 踩坑沉淀为护栏           | 审批生产发布与不可逆数据库变更                |

---

## 三条工作流通道（先选路，再按阶段执行）

不是每个改动都要走完整 6 阶段。按风险选择通道，但任何通道都**不得跳过** `npm run gate`（UI/路由改动再加 `npm run verify:browser`）。

| 通道         | 适用场景                                         | 必经阶段                                                                                 | 人工门禁                                        | 最低证据                                 |
| :----------- | :----------------------------------------------- | :--------------------------------------------------------------------------------------- | :---------------------------------------------- | :--------------------------------------- |
| **Full**     | 新 Web 应用、核心架构/鉴权重构、首次落地设计系统 | 1→2→3→4→5→6                                                                              | 门禁 1（SPEC）+ 门禁 2（基准页）+ 发布审批      | 6 阶段全部产出物                         |
| **Standard** | 新增业务功能、多文件改动                         | 1→3→4→5→6（阶段 2 仅在引入新界面模式时执行）                                             | 门禁 1 + 发布审批（涉及高风险写操作时）         | SPEC/PLAN、AC 追溯、门禁与截图、审查报告 |
| **Fast**     | 修 bug、文案/样式微调、依赖补丁                  | 先写复现失败测试（`.agents/skills/debug-systematic/SKILL.md`）→ 阶段 3 最小修复 → 阶段 4 | 仅当涉及鉴权、资金、不可逆迁移时升级为 Standard | 回归测试 + 新跑的 `gate` 输出            |

**共用铁律**

- **测试先行**：阶段 3 一律先写失败测试、看到正确失败原因，再写实现；测试标题带 `AC-N`，`npm run guard` 校验已批准/已实现 SPEC 的验收标准是否有测试承接。
- **规约生命周期**：`docs/specs/<slug>/SPEC.md` 描述"一次变更"，`docs/specs/CURRENT.md` 是"当前系统行为"的活规约。阶段 6 用 `npm run spec:archive -- <slug>` 把已实现的变更归档到 `docs/specs/archive/`，并回写一行能力；后续行为变化另开新 SPEC，不改写归档。
- **人工门禁**：门禁 1 的 SPEC 审批与发布审批由 PR 模板和人工复核承载；CI 负责拦截占位符、AC 失联、写接口护栏与质量门禁。

---

## 每日标准操作节奏（从 0 到上线一个新需求）

### Step 1：初始化规约目录

```bash
npm run feature:init -- <feature-slug>
```

命令会自动基于 `docs/templates/` 生成 `docs/specs/<feature-slug>/SPEC.md` 和 `PLAN.md`。

### Step 2：按阶段指令驱动任意 AI Agent

因为本仓库采用 `AGENTS.md` + `.agents/skills/` 跨工具开放标准，无论你使用 Cursor、Claude Code、Codex CLI 还是 GitHub Copilot，都可以按同一套口令推进：

1. **需求阶段**：
   > 读取 `.agents/skills/01-spec-clarify/SKILL.md`，先针对 `<需求描述>` 向我提出澄清问题，收敛后写入 `docs/specs/<slug>/SPEC.md`。未获我确认前不要写代码。
2. **视觉定调阶段**（新应用或核心新界面）：
   > 读取 `.agents/skills/02-ui-design-system/SKILL.md` 和 `docs/DESIGN_SYSTEM.md`，基于 `SPEC.md` 先只实现 1 个核心基准参考页并覆盖 Ready/Loading/Empty/Error 四态，等我视觉确认。
3. **切片开发阶段**（建议每完成 1–2 个切片开启干净新会话）：
   > 读取 `.agents/skills/03-vertical-slice/SKILL.md` 与 `docs/specs/<slug>/SPEC.md`，先写 `PLAN.md`，再实现 Slice 1（Zod 契约 -> Drizzle Schema -> API -> UI -> Vitest 单测）并跑通 `npm run check:fast`。
4. **验证闭环阶段**：
   > 读取 `.agents/skills/04-browser-verify/SKILL.md`，补齐关键路径 `e2e/` 用例，运行 `npm run gate` 和 `npm run verify:browser`，检查 `artifacts/verification/` 截图并修复所有问题。
5. **对抗审查阶段**（**务必新开干净会话或独立子 Agent**）：
   > 读取 `.agents/skills/05-adversarial-review/SKILL.md`，基于 `git diff main...HEAD` 和 `docs/specs/<slug>/SPEC.md` 做独立安全、逻辑和规约偏离审查，按 Blocker / Major / Minor 输出报告。
6. **发布与复利阶段**：
   > 读取 `.agents/skills/06-release-compound/SKILL.md`，确认 CI 与 Preview 验收，并将本轮踩坑沉淀到 ESLint / 回归测试或 `AGENTS.md`。

---

## 多 Agent 并行规范

当 `SPEC.md` 中存在多个互不依赖的垂直切片时，使用 Git Worktree 物理隔离目录，避免同一工作区互相覆盖：

```bash
git worktree add ../wt-slice-a -b feat/slice-a
git worktree add ../wt-slice-b -b feat/slice-b
```

每个 worktree 独立运行 `npm run gate` 与 `npm run verify:browser`，通过后再逐个合并到主分支。

---

## 工程复利原则（防止同一错误犯两次）

每次在阶段 4、阶段 5 或线上发现问题，按以下优先级沉淀资产（越靠前越可靠）：

1. **机器拦截**：补充 ESLint 规则、TypeScript 严格类型、Zod 校验或 Vitest/Playwright 回归测试；
2. **精简铁律**：在 `AGENTS.md` 第 4 节增加 1 行简明约束（并定期删掉过时条目，保持全文精炼）；
3. **检查项强化**：更新对应阶段 `.agents/skills/<stage>/SKILL.md` 的清单。
