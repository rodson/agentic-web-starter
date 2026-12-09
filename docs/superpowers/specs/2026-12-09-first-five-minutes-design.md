# 前 5 分钟：让陌生访客看懂并信任这个仓库

- 日期：2026-12-09
- 状态：待批准（builder check 已完成，两个待确认问题已由用户回答并写入第 8 节）
- 范围：README 首屏、演示/流程演示资产、在线 demo、安装与发布路径、分发材料。不改六阶段流程本身。

## 1. 意图与为什么

用户原话：「希望了解这个仓库的功能和目标，以及如何完成这些目标的 demo 或流程演示」，并要求「安装方便，使用简单，易上手，不消耗用户心智」，目标 GitHub 1000+ star。

本仓库的功能是「可执行的 AI Agent 开发流程」：六阶段技能、人工门、机器铁律、真实浏览器验收、可删除的全栈示例切片。目标是让别人不必靠「聊到看起来对」来做 Web 应用。前 5 分钟要让陌生访客先弄懂它能带来什么，再看到一段演示证明这些目标真的被达成；理解成本要低到不用安装、不用读 `AGENTS.md`。点 star 的理由应该是「原来 AI 写代码还能这样被验收」。

现状（已核实）：

- `origin/main` 与本地 HEAD 同为 `528404b`；本地有 79 个已暂存未提交文件、约 3700 行改动（CLI、社区文件、认证切片、中英文档等）。线上看到的仍是早期骨架。
- `create-agentic-web` 未发布（`npm view` 404）；GitHub Template 开关、release tag、social preview、topics、Discussions 未设置；README 的 Quick start 是「clone 本仓库后自己 npm install」。
- README 首屏是 badge + 一段说明 + 5 条 Why + 5 条命令，**没有任何图片或演示入口**。中英 README 已存在。
- `docs/DEMO.md` 已有 90–150 秒录屏脚本、with/without harness 对比基准协议和发布清单，但没有录屏、没有结果 CSV。
- `src/components/workflow/workflow-workbench.tsx` 的首页本身就是可点阶段、可复制 Agent 提示词的六阶段交互说明书，但没有部署、没有截图、没有链接。仓库已有 `artifacts/verification/desktop-chromium-home.png` 与 `mobile-chromium-home.png`，但 `/artifacts` 被 `.gitignore` 忽略，线上访客看不到。
- CLI 目前只接受 `create <dir>` / `adopt <dir>`，README 首屏写的却是裸命令 `npx create-agentic-web@latest my-app`；`docs/DEMO.md`、CLI README、CONTRIBUTING 又都写 `create` 子命令。
- 环境：Node 22 / npm 10 / ffmpeg 可用；无 Vercel CLI；`gh` 的 `GH_TOKEN` 无效；npm registry 指向腾讯镜像（发布到 npmjs 需显式 `--registry` 与登录态）。

## 2. 目标 / 非目标 / 反目标

**目标**

1. **30 秒理解**：README 首屏给出一句话价值、与 `create-next-app` 的一句话差异、唯一安装命令、一个可看的演示资产。
2. **一次真实流程演示**：90–150 秒动图/视频 + 一份 5 分钟「跟着做」步骤文档，展示 Agent 先反问 → `guard` 变红 → `gate` 变绿 → 浏览器截图证据 → living spec 更新。
3. **零安装交互 demo**：部署现有 workbench，README 有截图和链接，访客无需安装即可点阶段、复制提示词。
4. **安装路径真的可用**：`npx create-agentic-web@latest my-app`、Template 仓库开关、v0.1.0 tag、social preview、topics。
5. **分发**：中英一致的 30 秒 pitch、录屏、benchmark CSV、CHANGELOG/发布说明更新，作为触达 1000 star 的材料。

**非目标**

- 不做 C 方案里「一条命令 `npm run tour`」的引导式流程演示；用录屏 + 文档覆盖「跟着做」。
- 不新增阶段、技能、铁律、track、技术栈依赖；不改 `AGENTS.md` 的流程语义。
- 不建独立文档站、不做品牌重设计（social preview 静态图除外）。
- 不虚构 benchmark 数字，不在小样本上宣称统计显著性。
- 不引入外部视频托管依赖；「2 分钟演示」与首屏动图是同一个仓库内资产。
- 本版不实际执行需要账号的录屏、部署、publish、仓库设置、launch；只把它们做成可照做的清单（见第 8 节）。

**反目标（技术上成了也算失败）**

- 把六阶段、track、human gate 等概念前移到首屏，或让新人必须先读 `AGENTS.md` 才能上手。
- 第一个 aha 需要 Docker、数据库或密钥。
- 出现第二条安装路径或必需的新 CLI 参数。
- 首屏塞满 badge/表格却没有可看的证据；demo 与实际命令不一致、录屏是手工剪辑的假流程；README 出现占位图或死链。
- 把内部设计文档、草图目录、营销资产打进 npm 模板，或让生成的项目 README 还在宣传 "create-agentic-web"。

## 3. 约束与已定决定

**约束**

- 本仓库是自身流程的演示，改动须遵守自己的门禁：PR body 需要 `**Track**: Full | Standard | Fast`；`src/` 变更需 Approved spec 或 Fast + 回归测试（`scripts/check-human-gate.mjs`，仅 PR 触发）；完成前 `npm run gate` 全绿，UI/路由变更加 `npm run verify:browser`。
- Phase 0 之前任何对外动作都没有意义：线上必须先是当前完整版本。
- 需要用户凭据/账号的动作不在本版自动执行范围，写成明确操作清单（第 5 节 Phase 2 / `docs/LAUNCH.md`）。
- README.md / README.zh-CN.md 的事实必须同步；docs 沿用英文优先 + 中文翻译的约定。
- 保持零新增运行时依赖；不引入静态站生成器；演示资产尽量小（动图优先压缩到几 MB 内）。

**以下为我的决定（builder check 后定的调用，用户可在批准时否决）**

- **安装命令统一为裸形式** `npx create-agentic-web@latest my-app`：CLI 增加「位置参数即 create」的默认模式，`create <dir>` 与 `adopt <dir>` 继续保留，`--help` 同步；`packages/create-agentic-web/__tests__/cli.test.ts` 先补失败测试再实现；README / README.zh-CN / DEMO / WALKTHROUGH / CLI README / CONTRIBUTING 全部统一到这一条命令。理由：与 `create-next-app` 的心智模型一致，直接服务「唯一命令、不消耗心智」。
- **公开资产与模板资产严格分离**：`docs/assets/` 存放提交的二进制资产（demo.gif / mp4 封面 / 线上 demo 截图 / 桌面移动验收截图副本 / social preview），因为 `/artifacts` 被忽略、README 相对链接必须线上可见；`docs/LAUNCH.md` 放 pitch 与账号动作清单，`docs/benchmark/` 放原始 CSV 与提示词。`pack-template.mjs` 与 `index.mjs` 的 `create` / `adopt` 共用同一份按相对路径过滤的排除表，排除 `.superpowers/`、`docs/superpowers/`、`docs/assets/`、`docs/benchmark/`、`docs/DEMO.md`、`docs/LAUNCH.md`、`docs/WALKTHROUGH*`，`.superpowers/` 同时进 `.gitignore`。测试断言模板不含这些路径。
- **生成的项目用自己的短 README**：`template/README.md`（或 CLI 生成时覆写）说明「这是你的新应用」、启动与门禁命令、并链接回 starter 仓库；不复制营销首屏。
- **不落占位图、不落死链，但首屏在本版就能落地**：本版首屏用仓库已有的真实桌面截图作静态证据；README 不写尚不存在的 demo URL；录屏动图与在线 demo 链接写成清单里的两个明确增量补丁（替换/新增哪一行）。这样「仓库就绪」时首屏已是最终形态的可用版本，账号动作只是升级它。
- **完成线分两层**：builder 完成 = 代码、文档、真实静态证据、可复现脚本与清单齐备，`npm run gate` 全绿；发布完成 = 账号动作清单勾完（线上 demo 可访问、npx 命令可用、tag/设置就位、动图与 demo 链接补进首屏）。本版交付到 builder 完成线。
- **「5 分钟跟着做」是门禁演示，不是 agent 会话复刻**：`docs/WALKTHROUGH.md` 给 5 个命令步骤，每步写产物与证据；「Agent 反问 → SPEC」这一段指向录屏脚本，不声称 5 分钟能复现完整 Agent 会话。首屏第二个入口改叫「5 分钟跟着做」，避免与录屏重复。

## 4. 考虑过的方案（Approaches）

| 方案                          | 内容                                                    | 取舍                                                                     | 结论                                      |
| :---------------------------- | :------------------------------------------------------ | :----------------------------------------------------------------------- | :---------------------------------------- |
| **A** README 首屏 + 90 秒 GIF | 复刻 `docs/DEMO.md` 已有录屏脚本，把结果贴进首屏        | 零安装、最快被理解、star 转化最高；但演示是录好的，不能亲手点            | **选**                                    |
| **B** 在线交互 demo           | 部署现有 workbench，README 加截图 + 「先看在线 demo ↗」 | 可亲手点、不用装东西、复用已有页面；要维护一个线上站点和账号             | **选**                                    |
| **C** 5 分钟引导式流程演示    | 新增 `npm run tour`，一条命令自动演完六阶段并出报告     | 最能证明目标可达成，但工程量最大、要长期维护，且与「不新增概念」暂时冲突 | 暂缓，用录屏 + `docs/WALKTHROUGH.md` 覆盖 |
| 只加更多文档解释功能          | 扩充 Why / 流程表                                       | 与「不消耗心智」相反，被现状证明无效                                     | 放弃                                      |
| 只发 launch 帖、不做演示      | 依赖文字传播                                            | 没有可看证据，无法支撑「流程演示」这一用户诉求                           | 放弃                                      |

用户在浏览器草图中点选了 B，并在终端以「按建议来」确认 **A + B 为主线，C 暂缓**。理由：用户要的是「理解功能目标 + 看到达成目标的流程演示」，且要求低心智；A+B 复用已有资产（录屏脚本、交互首页、两张截图），工程量最小、见效最快。

## 5. 设计（怎么建）

**Phase 0 · 先让线上等于本地**（用户已选：直接推 main）

1. 把已暂存的 79 个文件整理成提交后直接 push 到 `origin/main`（不需要 PR human gate；`gh` token 无效不影响 git push）。确认线上含 CLI、社区文件、中英文档、认证切片。
2. 跑一次 `npm run gate` 与 `npm run verify:browser`，产出新的桌面/移动截图。

**Phase 1 · 仓库内可自动完成的部分**

3. CLI 裸命令默认 create 模式（TDD）+ `--help` + 全仓命令文案统一。
4. 模板排除表统一、`.gitignore`、生成项目的短 README、对应测试断言。
5. 把两张验收截图副本放进 `docs/assets/`，桌面图作为首屏静态证据；把 `docs/DEMO.md` 的录屏脚本补成精确命令清单、5 个镜头时间点与 ffmpeg 命令。
6. 新增 `docs/WALKTHROUGH.md`（中文版同步）：5 个编号步骤，每步给命令、应出现的产物、门禁证据和「该看哪里」，终点是 `/api/health` 绿、桌面/移动截图与 `spec:archive` 后的 living spec；从 README 首屏一步可达。
7. 新增 `docs/LAUNCH.md`：30 秒 pitch、中英 launch 文案骨架、账号动作清单（含「录屏后把 demo.gif 换进 README 第 X 行」「部署后补 demo URL」两条增量补丁）、观测指标（star / npm 周下载 / demo 访问）；social preview 静态图用现有首页截图合成六阶段管线 + `npm run gate` 字样，不改产品 UI。

**Phase 2 · 账号动作清单（本版只交付清单，不执行）**

8. 按 `docs/DEMO.md` 脚本录制 90–150 秒无剪辑片段，压成 `docs/assets/demo.gif`（或短 mp4 + 静态封面），并替换 README 首屏那张静态图。
9. 部署现有 Next.js 应用到托管账号（优先 Vercel 导入 GitHub 仓库，零配置、无 CLI 依赖），得到 demo URL 与线上页面截图，按清单补进 README / DEMO.md / 仓库 homepage 与 description。账号不可用时的退路是 GitHub Pages 托管首页静态快照，但必须明确标注「静态预览，不是运行中的应用」。
10. `npm run cli:pack` → 干净目录验证 `npx create-agentic-web@latest --help` 与 `npx create-agentic-web@latest smoke-app` → `npm publish --registry https://registry.npmjs.org`（用户 npm 登录态）。
11. GitHub 设置：Template repository 开关、topics、social preview、Discussions、private vulnerability reporting、验证 issue/PR 模板渲染；打 `v0.1.0` tag 并用 CHANGELOG 生成 release notes，更新 Known limitations。

**Phase 3 · 首屏落地（引用真实资产）**

12. README.md 首屏顺序固定为：一句话价值 → 与 `create-next-app` 的一句话差异 → `npx create-agentic-web@latest my-app`（唯一命令）→ 真实截图证据 → 入口（5 分钟跟着做 / 中文；在线 demo 链接按清单第 9 步补）→ What you get（3 条）→ 六阶段表 → Quick start 改为「从 CLI 创建」，把 clone 本仓库的说明移到 CONTRIBUTING。README.zh-CN.md 同步。
13. CHANGELOG / DEMO.md 发布清单相应项更新；benchmark CSV（按 DEMO.md 协议每臂至少 5 次，附原始 CSV 与提示词；无数据就不写数字）与中英 launch 文案作为后续分发输入。

**Phase 4 · 分发（清单交付）**

14. 用真实资产发 launch 材料；记录 star 数、npm 周下载、demo 站点访问作为后续观测，不作为功能。

## 6. 留给 builder 的决定

- 动图的具体剪辑节奏、尺寸、文件命名与压缩参数。
- 部署平台、demo 域名、静态快照退路的实现细节。
- launch 文案措辞与渠道顺序；social preview 的视觉细节（只要求六阶段与 gate 命令可读）。
- 中英文档的翻译措辞；`WALKTHROUGH.md` 每步的截图取舍。
- README 首屏内部小标题的具体命名；CLI 默认 create 模式的具体错误提示文案。

## 7. 完成判据（可验证）

**builder 完成线（本版）**

- 干净目录里 `npx create-agentic-web@latest smoke-app` 的本地等价命令成功，生成项目的 `npm run gate` 通过；模板不含 `.superpowers/`、`docs/superpowers/`、`docs/assets/`、`.env.local`；生成项目 README 不宣传 starter 自身。
- README 首屏有一句话价值、唯一安装命令、真实截图证据、可点的跟着做/中文入口；中文版事实一致；Quick start 不再要求 clone 本仓库；无占位图与死链。
- `docs/WALKTHROUGH.md` 的 5 步可照做，每步有对应产物或证据链接；`docs/DEMO.md` 的录屏脚本可复现出动图；`docs/LAUNCH.md` 的账号动作清单逐步可执行且写明两个增量补丁。
- `npm run gate`、`npm run verify:browser`、CI 全绿；CHANGELOG 的 Known limitations 已更新；无虚构 benchmark 数字。

**发布完成线（清单勾完后）**

- 线上 demo 可访问且 README 链接与截图对应；`npx create-agentic-web@latest smoke-app` 真的成功；v0.1.0 tag / 仓库设置就位；首屏静态图已换成 90–150 秒动图。

## 8. 用户已确认的决定（原 builder check 剩下的两个问题）

1. **上线方式：直接推 main。** 79 个已暂存文件整理成提交后由我直接 push 到 `origin/main`，不走 PR + human gate；`gh` token 无效不影响该路线。代价是这次 seed commit 没有经过 PR human gate，门禁从后续 PR 开始生效。
2. **完成线：仓库就绪 + 清单。** 本版把代码、文档、真实静态证据、可复现录屏脚本、首屏落地和逐步操作清单做完并跑绿门禁；录屏、部署、npm publish、GitHub 设置、launch 由用户按清单执行。README 不留占位图/死链，账号动作完成后用清单里的两个增量补丁升级首屏。
