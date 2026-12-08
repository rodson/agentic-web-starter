"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clipboard,
  FileCode2,
  FolderPlus,
  Layers,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { WorkflowStageId } from "@/contracts/workflow";
import {
  HARNESS_LAYERS,
  QUICKSTART_COMMANDS,
  SAMPLE_REFERENCE_SLICES,
  WORKFLOW_STAGES,
} from "@/data/workflow-stages";

interface WorkflowWorkbenchProps {
  databaseConfigured: boolean;
}

type PreviewState = "ready" | "loading" | "empty" | "error";

export function WorkflowWorkbench({ databaseConfigured }: WorkflowWorkbenchProps) {
  const [selectedStageId, setSelectedStageId] = useState<WorkflowStageId>("spec");
  const [previewState, setPreviewState] = useState<PreviewState>("ready");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeStage =
    WORKFLOW_STAGES.find((stage) => stage.id === selectedStageId) ?? WORKFLOW_STAGES[0];

  async function handleCopy(key: string, text: string) {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(text);
      }
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 1800);
    } catch {
      setCopiedKey(null);
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top bar */}
      <header className="border-b border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex size-7 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground">
              AW
            </span>
            <span className="text-sm font-semibold tracking-tight">Agentic Web Starter</span>
            <Badge variant="outline" className="font-mono text-[11px]">
              v0.1 · Cross-Agent
            </Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 rounded-md border border-border px-2.5 py-1 font-mono">
              <span
                className={
                  databaseConfigured
                    ? "size-1.5 rounded-full bg-emerald-600"
                    : "size-1.5 rounded-full bg-amber-500"
                }
              />
              DB: {databaseConfigured ? "configured" : "optional (unset)"}
            </span>
            <Badge variant="secondary" className="font-mono text-[11px]">
              Next.js 16 + Drizzle + Playwright
            </Badge>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12">
        {/* Hero / Orientation Section (Open layout, clear hierarchy, no decorative gradients) */}
        <section aria-labelledby="starter-hero-title" className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="outline">AGENTS.md + .agents/skills/</Badge>
              <Badge variant="outline">ESLint + Prettier</Badge>
              <Badge variant="outline">Drizzle + Zod</Badge>
            </div>
            <h1
              id="starter-hero-title"
              className="text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              6 阶段 AI Agent Web 开发固定工作流与工程底座
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              把需求澄清、视觉基准定调、垂直切片编码、真实浏览器闭环、独立对抗审查与部署复利固化为仓库内可执行资产。此页面同时充当{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                Stage 02
              </code>{" "}
              设计系统基准参考页——开始真实业务时，运行下方初始化命令并替换{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/app/page.tsx
              </code>
              。
            </p>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                <Terminal className="size-3.5 text-muted-foreground" />
                快速启动命令
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">CLI First</span>
            </div>
            <div className="flex flex-col gap-2">
              {QUICKSTART_COMMANDS.map((item) => {
                const isCopied = copiedKey === item.command;
                return (
                  <div
                    key={item.command}
                    className="flex items-center justify-between gap-2 rounded-lg border border-border bg-muted/40 px-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] text-muted-foreground">{item.label}</p>
                      <code className="block truncate font-mono text-xs text-foreground">
                        {item.command}
                      </code>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`复制命令：${item.command}`}
                      onClick={() => handleCopy(item.command, item.command)}
                    >
                      {isCopied ? (
                        <Check className="size-3.5 text-emerald-600" />
                      ) : (
                        <Clipboard className="size-3.5" />
                      )}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <Separator />

        {/* Section 1: 6-Stage Interactive Pipeline */}
        <section aria-labelledby="pipeline-section-title" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="pipeline-section-title"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                固定 6 阶段流水线与强制退出门禁
              </h2>
              <p className="text-sm text-muted-foreground">
                点击任意阶段查看对应的跨工具 Skill 路径、强制产出物、退出门禁及可直接复制给 Agent
                的触发指令。
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              SOP 文档：docs/WORKFLOW.md
            </span>
          </div>

          {/* Stage Selector Bar */}
          <div
            role="tablist"
            aria-label="6 阶段工作流选择"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {WORKFLOW_STAGES.map((stage) => {
              const isSelected = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedStageId(stage.id)}
                  className={`flex flex-col items-start gap-1 rounded-lg border px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                    isSelected
                      ? "border-primary bg-accent text-accent-foreground"
                      : "border-border bg-card text-foreground hover:bg-muted/60"
                  }`}
                >
                  <span className="font-mono text-[11px] font-medium text-muted-foreground">
                    STAGE {stage.step}
                  </span>
                  <span className="text-xs font-semibold leading-snug">{stage.title}</span>
                </button>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <Card>
            <CardHeader className="border-b border-border pb-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="default" className="font-mono">
                      STAGE {activeStage.step}
                    </Badge>
                    <CardTitle className="text-base">{activeStage.title}</CardTitle>
                  </div>
                  <CardDescription>{activeStage.subtitle}</CardDescription>
                </div>
                <code className="rounded-md border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-foreground">
                  {activeStage.skillPath}
                </code>
              </div>
            </CardHeader>

            <CardContent className="grid gap-6 pt-2 lg:grid-cols-12">
              <div className="flex flex-col gap-4 lg:col-span-7">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-xs font-medium text-muted-foreground">强制产出物</p>
                    <p className="mt-1 font-mono text-xs text-foreground">
                      {activeStage.requiredArtifact}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-xs font-medium text-muted-foreground">
                      退出条件（Exit Gate）
                    </p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{activeStage.exitGate}</p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">阶段执行检查清单</p>
                  <ul className="flex flex-col gap-2">
                    {activeStage.checklist.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm leading-5">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-lg border border-border bg-muted/25 p-4 lg:col-span-5">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <ShieldCheck className="size-4 text-primary" />
                    人工门禁（Human Gate）
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">{activeStage.humanGate}</p>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      可直接复用的 Agent 触发指令
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="xs"
                      onClick={() =>
                        handleCopy(`prompt-${activeStage.id}`, activeStage.promptSnippet)
                      }
                    >
                      {copiedKey === `prompt-${activeStage.id}` ? (
                        <>
                          <Check className="size-3 text-emerald-600" />
                          已复制
                        </>
                      ) : (
                        <>
                          <Clipboard className="size-3" />
                          复制指令
                        </>
                      )}
                    </Button>
                  </div>
                  <p className="rounded-md border border-border bg-background p-3 font-mono text-xs leading-5 text-foreground">
                    {activeStage.promptSnippet}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        <Separator />

        {/* Section 2: Stage 2 Reference Panel demonstrating Ready / Loading / Empty / Error */}
        <section aria-labelledby="reference-states-title" className="flex flex-col gap-5">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="reference-states-title"
                className="text-lg font-semibold tracking-tight text-foreground"
              >
                Stage 02 视觉标尺：四态交互参考面板
              </h2>
              <p className="text-sm text-muted-foreground">
                所有业务数据视图必须完整覆盖 Ready / Loading / Empty / Error
                四种状态。切换下方标签即可预览规范实现。
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              设计规范：docs/DESIGN_SYSTEM.md
            </span>
          </div>

          <Tabs
            value={previewState}
            onValueChange={(value) => setPreviewState(value as PreviewState)}
          >
            <TabsList
              aria-label="界面四态切换预览"
              className="grid w-full grid-cols-2 gap-1 p-1 group-data-horizontal/tabs:h-auto sm:inline-flex sm:w-fit sm:gap-0 sm:group-data-horizontal/tabs:h-8"
            >
              <TabsTrigger value="ready">Ready 正常态</TabsTrigger>
              <TabsTrigger value="loading">Loading 加载态</TabsTrigger>
              <TabsTrigger value="empty">Empty 空态</TabsTrigger>
              <TabsTrigger value="error">Error 错误态</TabsTrigger>
            </TabsList>

            <TabsContent value="ready" className="mt-3">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Layers className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">垂直切片交付状态（示例数据）</span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    3 个活跃切片
                  </span>
                </div>
                <div className="divide-y divide-border">
                  {SAMPLE_REFERENCE_SLICES.map((slice) => (
                    <div
                      key={slice.id}
                      className="flex flex-col gap-2 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-medium text-foreground">{slice.title}</span>
                          <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                            {slice.slug}
                          </code>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">{slice.stageLabel}</p>
                      </div>
                      <div className="flex items-center gap-3 text-xs">
                        <span className="font-mono tabular-nums text-muted-foreground">
                          {slice.testsCount} tests
                        </span>
                        <span className="text-muted-foreground">{slice.updatedAtLabel}</span>
                        <Badge variant={slice.gateStatus === "passed" ? "secondary" : "outline"}>
                          {slice.gateStatus === "passed" ? "Gate 通过" : "待审查"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="loading" className="mt-3">
              <div
                role="status"
                aria-label="正在加载垂直切片状态"
                className="overflow-hidden rounded-xl border border-border bg-card"
              >
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="h-4 w-44 animate-pulse rounded bg-muted" />
                  <div className="h-4 w-20 animate-pulse rounded bg-muted" />
                </div>
                <div className="divide-y divide-border">
                  {[0, 1, 2].map((index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-2 px-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex flex-col gap-2">
                        <div className="h-4 w-60 animate-pulse rounded bg-muted" />
                        <div className="h-3 w-36 animate-pulse rounded bg-muted/70" />
                      </div>
                      <div className="h-5 w-24 animate-pulse rounded-full bg-muted" />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="empty" className="mt-3">
              <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border bg-card px-6 py-10 text-center">
                <span className="inline-flex size-10 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                  <FolderPlus className="size-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-semibold text-foreground">
                    尚未初始化任何业务功能规约
                  </h3>
                  <p className="max-w-md text-xs leading-5 text-muted-foreground">
                    运行{" "}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">
                      npm run feature:init -- &lt;slug&gt;
                    </code>{" "}
                    生成首份 SPEC.md，完成人工门禁 1 后即可按垂直切片推进。
                  </p>
                </div>
                <Button type="button" size="sm" onClick={() => setPreviewState("ready")}>
                  查看示例切片数据
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="error" className="mt-3">
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>无法读取切片验证记录</AlertTitle>
                <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    数据库连接未响应或查询超时（示例错误态，已隐藏敏感连接串与内部堆栈）。
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewState("ready")}
                    className="w-fit shrink-0"
                  >
                    <RefreshCw className="size-3.5" />
                    重新加载
                  </Button>
                </AlertDescription>
              </Alert>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        {/* Section 3: Deterministic Harness & Architecture Breakdown (Open 2x2 grid with hairline dividers) */}
        <section aria-labelledby="harness-section-title" className="flex flex-col gap-5">
          <div className="flex items-center gap-2">
            <FileCode2 className="size-4 text-primary" />
            <h2
              id="harness-section-title"
              className="text-lg font-semibold tracking-tight text-foreground"
            >
              仓库内置工程护栏一览
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {HARNESS_LAYERS.map((layer) => (
              <div key={layer.title} className="flex flex-col gap-2.5 border-t border-border pt-4">
                <h3 className="text-sm font-semibold text-foreground">{layer.title}</h3>
                <ul className="flex flex-col gap-1.5 text-sm leading-6 text-muted-foreground">
                  {layer.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground/70" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-8 border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs text-muted-foreground sm:px-6">
          <span>Agentic Web Starter · Spec-Driven &amp; Verification-First</span>
          <span className="font-mono">
            健康探活：<code>/api/health</code>
          </span>
        </div>
      </footer>
    </div>
  );
}
