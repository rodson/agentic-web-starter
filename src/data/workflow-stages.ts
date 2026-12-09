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
    title: "Spec & Contracts",
    subtitle: "Settle scope and data contracts before implementation",
    skillPath: ".agents/skills/01-spec-clarify/SKILL.md",
    requiredArtifact: "docs/specs/<slug>/SPEC.md",
    exitGate:
      "No TBD/TODO in the spec; define Non-goals, Zod contracts, Drizzle schema, and vertical slices",
    humanGate:
      "Human gate 1: confirm scope, trade-offs, and the data model; no code until approved",
    promptSnippet:
      "Read .agents/skills/01-spec-clarify/SKILL.md, ask clarifying questions about the current requirement first, then write the outcome to docs/specs/<slug>/SPEC.md. Do not start coding before I confirm.",
    checklist: [
      "Run npm run feature:init -- <slug> to scaffold the spec directory",
      "Define the target user, primary path, and an explicit Non-goals list",
      "Define Zod request/response contracts and a draft Drizzle schema first",
      "Split into independently verifiable vertical slices with testable acceptance criteria",
    ],
  },
  {
    id: "design",
    step: "02",
    title: "Visual System & Reference Page",
    subtitle: "Semantic tokens and one reference page to kill the generic AI look",
    skillPath: ".agents/skills/02-ui-design-system/SKILL.md",
    requiredArtifact: "docs/DESIGN_SYSTEM.md + 1 core reference page",
    exitGate:
      "Use only shadcn/ui primitives and semantic tokens; cover all four states and desktop/mobile breakpoints",
    humanGate:
      "Human gate 2: review hierarchy, density, and polish of the first reference page in the browser before adding more pages",
    promptSnippet:
      "Read .agents/skills/02-ui-design-system/SKILL.md and docs/DESIGN_SYSTEM.md. Implement only the Slice 1 reference page, covering Ready/Loading/Empty/Error and both viewports; wait for my sign-off on the visual direction.",
    checklist: [
      "Reuse src/components/ui/* primitives; no ad-hoc controls or hardcoded colors",
      "Use the accent color sparingly; avoid large gradients and walls of identical cards",
      "Cover the four real business states: Ready, Loading, Empty, and Error",
      "Verify no clipping or horizontal scroll at 1280x800 desktop and 390x844 mobile",
    ],
  },
  {
    id: "slice",
    step: "03",
    title: "Planning & Vertical Slices",
    subtitle: "Small steps through Schema -> API -> UI -> unit tests",
    skillPath: ".agents/skills/03-vertical-slice/SKILL.md",
    requiredArtifact: "docs/specs/<slug>/PLAN.md + business slice + Vitest unit tests",
    exitGate: "One slice runs end to end; npm run check:fast and npm run test pass",
    humanGate:
      "Review high-risk database migrations, permission boundaries, and new external dependencies as needed",
    promptSnippet:
      "Read .agents/skills/03-vertical-slice/SKILL.md and SPEC.md, complete PLAN.md first, then implement Slice 1 in the order Zod -> Drizzle -> Route Handler -> UI -> Vitest and get npm run check:fast passing.",
    checklist: [
      "Check node_modules/next/dist/docs/ for the Next.js 16 API instead of guessing older patterns",
      "Guard write endpoints with validateSameOriginWrite and Zod input validation by default",
      "Commit in small vertical-slice increments; start a fresh session after a slice to avoid context drift",
      "Add Vitest unit tests for core logic and validation paths in the same slice",
    ],
  },
  {
    id: "verify",
    step: "04",
    title: "Automated Verification & Browser Loop",
    subtitle: "Replace guesswork with fresh command output and real rendering evidence",
    skillPath: ".agents/skills/04-browser-verify/SKILL.md",
    requiredArtifact: "Green gate output + artifacts/verification/ screenshots + e2e/*.spec.ts",
    exitGate: "npm run gate and npm run verify:browser pass (0 console/network errors)",
    humanGate: "Machines close the basic regression loop; attach screenshots and reports to the PR",
    promptSnippet:
      "Read .agents/skills/04-browser-verify/SKILL.md, complete e2e tests for critical paths, run npm run gate then npm run verify:browser, check both viewport screenshots, and fix every error.",
    checklist: [
      "Run npm run gate (Prettier -> ESLint -> TypeScript -> Vitest -> Build)",
      "Run npm run verify:browser to drive real interactions at desktop and mobile viewports",
      "Hard-assert 0 console.error, 0 uncaught page errors, 0 unexpected 4xx/5xx",
      "Review screenshots visually and turn interaction issues into lasting regression tests",
    ],
  },
  {
    id: "review",
    step: "05",
    title: "Independent Adversarial Review",
    subtitle: "Fresh context, focused on security, authorization, and spec drift",
    skillPath: ".agents/skills/05-adversarial-review/SKILL.md",
    requiredArtifact: "Structured review report (Blocker / Major / Minor)",
    exitGate: "Zero Blockers, then rerun the Stage 4 automated gate",
    humanGate:
      "Human sign-off on auth/IDOR, irreversible data changes, external side effects, and real-world feel",
    promptSnippet:
      "In a new session, read .agents/skills/05-adversarial-review/SKILL.md and review git diff main...HEAD against SPEC.md for security, logic, and YAGNI issues; list concrete line numbers by severity.",
    checklist: [
      "Never self-review in the same long session that wrote the code; open a clean context",
      "Check secret handling, CSRF, auth/IDOR, SQL injection, XSS, and SSR hydration safety",
      "Verify each SPEC.md acceptance criterion and remove out-of-scope over-engineering",
      "Rerun the Stage 4 verification loop after any fix",
    ],
  },
  {
    id: "release",
    step: "06",
    title: "Preview Deploy & Compounding",
    subtitle: "Rehearse on production-like infra and turn each pitfall into a lasting guardrail",
    skillPath: ".agents/skills/06-release-compound/SKILL.md",
    requiredArtifact: "Green CI + Preview health check + updated rules/tests",
    exitGate: "GitHub Actions green, Preview /api/health returns 200, lessons captured",
    humanGate: "Approve production releases and database changes (follow Expand & Contract)",
    promptSnippet:
      "Read .agents/skills/06-release-compound/SKILL.md, check the PR template and CI gate status, and turn this round's typical issues into an ESLint rule, a regression test, or a one-line AGENTS.md constraint.",
    checklist: [
      "Attach spec, gate, and screenshot evidence per .github/PULL_REQUEST_TEMPLATE.md",
      "Verify /api/health and critical paths on the branch Preview; check proxy header and env var differences",
      "Evolve the database with backward-compatible expand-then-contract; never auto-run destructive production SQL",
      "Capture recurring pitfalls in automated checks or AGENTS.md section 4 to keep compounding",
    ],
  },
];

export const SAMPLE_REFERENCE_SLICES: ReferenceSliceItem[] = [
  {
    id: "slice-1",
    slug: "workspace-health-api",
    title: "Health check and cross-site write guard",
    stageLabel: "Stage 06 · Shipped",
    gateStatus: "passed",
    testsCount: 11,
    updatedAtLabel: "Today 14:20",
  },
  {
    id: "slice-2",
    slug: "feature-spec-contract",
    title: "Drizzle schema + Zod typed contracts",
    stageLabel: "Stage 04 · Gate passed",
    gateStatus: "passed",
    testsCount: 8,
    updatedAtLabel: "Today 14:45",
  },
  {
    id: "slice-3",
    slug: "preview-smoke-pipeline",
    title: "GitHub Actions CI + Playwright dual-viewport pipeline",
    stageLabel: "Stage 05 · Pending review",
    gateStatus: "pending",
    testsCount: 4,
    updatedAtLabel: "Today 15:10",
  },
];

export const QUICKSTART_COMMANDS = [
  {
    label: "1. Scaffold a new spec",
    command: "npm run feature:init -- my-first-feature",
  },
  {
    label: "2. Run the full local gate",
    command: "npm run gate",
  },
  {
    label: "3. Start browser verification",
    command: "npm run verify:browser",
  },
] as const;

export const HARNESS_LAYERS = [
  {
    title: "Cross-Agent Rules",
    items: [
      "AGENTS.md as single source of truth (<= 150 lines of hard rules)",
      "CLAUDE.md as a minimal compatibility pointer, zero config drift",
      ".agents/skills/ loads 6-stage workflow skills on demand",
      ".mcp.example.json for minimal optional MCP (CLI first)",
    ],
  },
  {
    title: "Types, Data & Security Contracts",
    items: [
      "Next.js 16 (App Router) + React 19 + TS strict",
      "Contract-first Zod (src/contracts/) + Drizzle ORM (src/db/)",
      "validateSameOriginWrite guards cross-site writes (Sec-Fetch-Site)",
      "GET /api/health endpoint with zero secret leakage",
    ],
  },
  {
    title: "Deterministic Quality Gates",
    items: [
      "ESLint (Next Core Web Vitals + TS) + Prettier format checks",
      "Vitest + Testing Library unit and component interaction tests",
      "Playwright E2E at desktop 1280x800 + mobile 390x844",
      "GitHub Actions CI runs gates and archives visual evidence",
    ],
  },
  {
    title: "Visual Baseline Without Mockups",
    items: [
      "Tailwind CSS v4 + shadcn/ui (@base-ui/react primitives)",
      "Semantic design tokens (light/dark ready, restrained accent)",
      "Mandatory Ready / Loading / Empty / Error states",
      "docs/DESIGN_SYSTEM.md checklist against generic AI templates",
    ],
  },
] as const;
