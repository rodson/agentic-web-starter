import type { GateStatus, WorkflowStageId } from "@/contracts/workflow";

export interface WorkflowStageDefinition {
  id: WorkflowStageId;
  step: string;
  title: string;
  subtitle: string;
  skillPath: string;
  requiredArtifact: string;
  exitGate: string;
  humanGate: string;
  promptSnippet: string;
  checklist: string[];
}

export interface ReferenceSliceItem {
  id: string;
  slug: string;
  title: string;
  stageLabel: string;
  gateStatus: GateStatus;
  testsCount: number;
  updatedAtLabel: string;
}

export const WORKFLOW_STAGES: WorkflowStageDefinition[] = [
  {
    id: "spec",
    step: "01",
    title: "需求规约与契约",
    subtitle: "先收敛边界与数据契约，再谈实现",
    skillPath: ".agents/skills/01-spec-clarify/SKILL.md",
    requiredArtifact: "docs/specs/<slug>/SPEC.md",
    exitGate: "文档中无 TBD/TODO；明确 Non-goals、Zod 契约、Drizzle 表结构与垂直切片",
    humanGate: "人工门禁 1：确认业务范围、取舍清单与数据模型，未批准前禁止写代码",
    promptSnippet:
      "读取 .agents/skills/01-spec-clarify/SKILL.md，先针对当前需求提出澄清问题，收敛后写入 docs/specs/<slug>/SPEC.md。获得我确认前不要进入编码。",
    checklist: [
      "运行 npm run feature:init -- <slug> 初始化规约目录",
      "明确目标用户、核心主路径与显式 Non-goals 清单",
      "先行定义 Zod 请求/响应契约与 Drizzle Schema 草案",
      "拆分为可独立验证的垂直切片并写出可测试验收标准",
    ],
  },
  {
    id: "design",
    step: "02",
    title: "视觉系统与基准页",
    subtitle: "用语义 Token + 单一基准参考页消灭“AI 味”",
    skillPath: ".agents/skills/02-ui-design-system/SKILL.md",
    requiredArtifact: "docs/DESIGN_SYSTEM.md + 1 个核心基准参考页",
    exitGate: "全部采用 shadcn/ui 原语与语义 Token；补齐四态与桌面/移动端断点",
    humanGate: "人工门禁 2：在浏览器中审阅首屏基准页的层级、密度与质感，再扩展其他页面",
    promptSnippet:
      "读取 .agents/skills/02-ui-design-system/SKILL.md 与 docs/DESIGN_SYSTEM.md，仅实现 Slice 1 的基准参考页，覆盖 Ready/Loading/Empty/Error 四态与双端布局，等我确认视觉方向。",
    checklist: [
      "严格复用 src/components/ui/* 原语，禁止散装手写控件与硬编码色值",
      "克制主强调色使用范围，避免大面积渐变与雷同卡片墙",
      "补齐 Ready、Loading、Empty、Error 四种真实业务状态",
      "验证 1280x800 桌面端与 390x844 移动端均无截断或横向滚动",
    ],
  },
  {
    id: "slice",
    step: "03",
    title: "规划与垂直切片开发",
    subtitle: "小步贯通 Schema -> API -> UI -> 单测",
    skillPath: ".agents/skills/03-vertical-slice/SKILL.md",
    requiredArtifact: "docs/specs/<slug>/PLAN.md + 业务切片 + Vitest 单测",
    exitGate: "单切片端到端可运行；npm run check:fast 与 npm run test 全绿",
    humanGate: "按需复核高风险数据库迁移、权限边界与外部依赖引入",
    promptSnippet:
      "读取 .agents/skills/03-vertical-slice/SKILL.md 和 SPEC.md，先补全 PLAN.md，再按 Zod -> Drizzle -> Route Handler -> UI -> Vitest 顺序实现 Slice 1 并跑通 npm run check:fast。",
    checklist: [
      "查阅 node_modules/next/dist/docs/ 确认 Next.js 16 API，不盲猜旧版写法",
      "写接口默认接入 validateSameOriginWrite 与 Zod 入参校验",
      "按垂直切片小粒度提交，完成切片后建议新开会话避免上下文漂移",
      "核心逻辑与校验路径同步补齐 Vitest 单元测试",
    ],
  },
  {
    id: "verify",
    step: "04",
    title: "自动化验证与浏览器闭环",
    subtitle: "用新鲜命令输出和真实渲染证据替代“我觉得没问题”",
    skillPath: ".agents/skills/04-browser-verify/SKILL.md",
    requiredArtifact: "门禁全绿输出 + artifacts/verification/ 截图 + e2e/*.spec.ts",
    exitGate: "npm run gate 与 npm run verify:browser 全绿（0 Console/网络异常）",
    humanGate: "基础回归由机器闭环完成，PR 中直接附带截图与报告证据",
    promptSnippet:
      "读取 .agents/skills/04-browser-verify/SKILL.md，补全关键路径 e2e 测试，依次运行 npm run gate 与 npm run verify:browser，核验双端截图并修复全部报错。",
    checklist: [
      "执行 npm run gate（Prettier -> ESLint -> TypeScript -> Vitest -> Build）",
      "执行 npm run verify:browser 在桌面与移动视口真实驱动页面交互",
      "硬断言 0 console.error、0 uncaught pageerror、0 异常 4xx/5xx",
      "人工或视觉检查截图，将发现的交互问题固化为长期回归用例",
    ],
  },
  {
    id: "review",
    step: "05",
    title: "独立对抗式审查",
    subtitle: "新开干净上下文，专查安全、越权与 Spec 偏离",
    skillPath: ".agents/skills/05-adversarial-review/SKILL.md",
    requiredArtifact: "结构化审查报告（Blocker / Major / Minor）",
    exitGate: "全部 Blocker 清零，并回到阶段 4 重新跑通自动化门禁",
    humanGate: "人工重点把关鉴权/越权、不可逆数据操作、外部副作用与真实手感",
    promptSnippet:
      "在新会话中读取 .agents/skills/05-adversarial-review/SKILL.md，基于 git diff main...HEAD 与 SPEC.md 做独立安全、逻辑和 YAGNI 审查，按严重级别列出具体行号问题。",
    checklist: [
      "严禁在写代码的同一长对话里自审，务必新开干净上下文",
      "逐项核验密钥安全、CSRF、鉴权/IDOR、SQL 注入、XSS 与 SSR 水合安全",
      "对照 SPEC.md 验收清单逐条核验，清理超出范围的过度封装",
      "任何修复完成后必须重新执行阶段 4 验证闭环",
    ],
  },
  {
    id: "release",
    step: "06",
    title: "Preview 部署与工程复利",
    subtitle: "类生产预演上线，并把每次踩坑沉淀为永久护栏",
    skillPath: ".agents/skills/06-release-compound/SKILL.md",
    requiredArtifact: "绿色 CI + Preview 探活 + 规范/测试回写",
    exitGate: "GitHub Actions 全绿、Preview /api/health 返回 200、经验已沉淀",
    humanGate: "审批生产环境发布与数据库变更（遵循 Expand & Contract）",
    promptSnippet:
      "读取 .agents/skills/06-release-compound/SKILL.md，检查 PR 模板与 CI 门禁状态，并将本轮排查出的典型问题沉淀为 ESLint 规则、回归测试或 AGENTS.md 一行约束。",
    checklist: [
      "按 .github/PULL_REQUEST_TEMPLATE.md 附上 Spec、门禁和截图证据",
      "在分支 Preview 环境验证 /api/health 与核心路径，排查代理头/环境变量差异",
      "数据库演进遵循向后兼容扩展再清理，禁止自动执行破坏性生产 SQL",
      "把重复踩坑沉淀进自动化检查或 AGENTS.md 第 4 节，持续产生复利",
    ],
  },
];

export const SAMPLE_REFERENCE_SLICES: ReferenceSliceItem[] = [
  {
    id: "slice-1",
    slug: "workspace-health-api",
    title: "基础健康探活与跨站写请求安全护栏",
    stageLabel: "Stage 06 · 已上线",
    gateStatus: "passed",
    testsCount: 11,
    updatedAtLabel: "今日 14:20",
  },
  {
    id: "slice-2",
    slug: "feature-spec-contract",
    title: "Drizzle Schema + Zod 强类型契约底座",
    stageLabel: "Stage 04 · 门禁通过",
    gateStatus: "passed",
    testsCount: 8,
    updatedAtLabel: "今日 14:45",
  },
  {
    id: "slice-3",
    slug: "preview-smoke-pipeline",
    title: "GitHub Actions CI + Playwright 双端验证流水线",
    stageLabel: "Stage 05 · 待复核",
    gateStatus: "pending",
    testsCount: 4,
    updatedAtLabel: "今日 15:10",
  },
];

export const QUICKSTART_COMMANDS = [
  {
    label: "1. 初始化新需求规约",
    command: "npm run feature:init -- my-first-feature",
  },
  {
    label: "2. 跑通全量本地门禁",
    command: "npm run gate",
  },
  {
    label: "3. 启动真实浏览器验收",
    command: "npm run verify:browser",
  },
] as const;

export const HARNESS_LAYERS = [
  {
    title: "跨 Agent 规范底座",
    items: [
      "AGENTS.md 单一事实来源（<= 150 行精简铁律）",
      "CLAUDE.md 极简兼容指针，零配置漂移",
      ".agents/skills/ 按需加载 6 阶段固定技能",
      ".mcp.example.json 最小化可选 MCP（CLI 优先）",
    ],
  },
  {
    title: "类型、数据与安全契约",
    items: [
      "Next.js 16 (App Router) + React 19 + TS strict",
      "Zod 契约优先（src/contracts/）+ Drizzle ORM（src/db/）",
      "validateSameOriginWrite 跨站写请求防护（Sec-Fetch-Site）",
      "GET /api/health 零密钥泄露探活端点",
    ],
  },
  {
    title: "确定性质量门禁",
    items: [
      "ESLint (Next Core Web Vitals + TS) + Prettier 格式校验",
      "Vitest + Testing Library 单元与组件交互测试",
      "Playwright 桌面 1280x800 + 移动 390x844 双端 E2E",
      "GitHub Actions CI 自动执行门禁并归档视觉证据",
    ],
  },
  {
    title: "无设计稿视觉标尺",
    items: [
      "Tailwind CSS v4 + shadcn/ui（@base-ui/react 原语）",
      "语义化 Design Tokens（亮/暗主题就绪，克制强调色）",
      "强制覆盖 Ready / Loading / Empty / Error 四态",
      "docs/DESIGN_SYSTEM.md 固化反“AI 模板味”检查表",
    ],
  },
] as const;
