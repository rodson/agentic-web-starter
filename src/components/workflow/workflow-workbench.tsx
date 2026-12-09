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
              A 6-stage workflow and engineering harness for AI Agent web development
            </h1>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
              Spec clarification, visual baselines, vertical slice implementation, real browser
              verification, independent adversarial review, and release compounding are captured as
              executable assets in the repo. This page also serves as the{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                Stage 02
              </code>{" "}
              design system reference page — when you start real work, run the init command below
              and replace{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs text-foreground">
                src/app/page.tsx
              </code>
              .
            </p>
          </div>

          <div className="flex flex-col justify-between gap-3 rounded-xl border border-border bg-card p-4 lg:col-span-5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground">
                <Terminal className="size-3.5 text-muted-foreground" />
                Quickstart commands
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
                      aria-label={`Copy command: ${item.command}`}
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
                The 6-Stage Workflow and Required Exit Gates
              </h2>
              <p className="text-sm text-muted-foreground">
                Select a stage to see its cross-tool skill path, required artifact, exit gate, and a
                prompt you can copy straight to your agent.
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">SOP: docs/WORKFLOW.md</span>
          </div>

          {/* Stage Selector Bar */}
          <div
            role="tablist"
            aria-label="6-stage workflow selector"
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
                    <p className="text-xs font-medium text-muted-foreground">Required artifact</p>
                    <p className="mt-1 font-mono text-xs text-foreground">
                      {activeStage.requiredArtifact}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border bg-muted/30 p-3">
                    <p className="text-xs font-medium text-muted-foreground">Exit gate</p>
                    <p className="mt-1 text-xs leading-5 text-foreground">{activeStage.exitGate}</p>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-medium text-muted-foreground">Stage checklist</p>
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
                    Human gate
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">{activeStage.humanGate}</p>
                </div>

                <Separator />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-foreground">
                      Reusable agent prompt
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
                          Copied
                        </>
                      ) : (
                        <>
                          <Clipboard className="size-3" />
                          Copy prompt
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
                Stage 02 Visual Baseline: Four-State Reference Panel
              </h2>
              <p className="text-sm text-muted-foreground">
                Every business data view must cover all four states: Ready / Loading / Empty /
                Error. Switch the tabs below to preview the reference implementation.
              </p>
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              Design spec: docs/DESIGN_SYSTEM.md
            </span>
          </div>

          <Tabs
            value={previewState}
            onValueChange={(value) => setPreviewState(value as PreviewState)}
          >
            <TabsList
              aria-label="Preview the four UI states"
              className="grid w-full grid-cols-2 gap-1 p-1 group-data-horizontal/tabs:h-auto sm:inline-flex sm:w-fit sm:gap-0 sm:group-data-horizontal/tabs:h-8"
            >
              <TabsTrigger value="ready">Ready</TabsTrigger>
              <TabsTrigger value="loading">Loading</TabsTrigger>
              <TabsTrigger value="empty">Empty</TabsTrigger>
              <TabsTrigger value="error">Error</TabsTrigger>
            </TabsList>

            <TabsContent value="ready" className="mt-3">
              <div className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Layers className="size-4 text-muted-foreground" />
                    <span className="text-sm font-medium">Vertical slice status (sample data)</span>
                  </div>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">
                    3 active slices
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
                          {slice.gateStatus === "passed" ? "Gate passed" : "Pending review"}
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
                aria-label="Loading vertical slice status"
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
                    No feature spec has been initialized
                  </h3>
                  <p className="max-w-md text-xs leading-5 text-muted-foreground">
                    Run{" "}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono text-foreground">
                      npm run feature:init -- &lt;slug&gt;
                    </code>{" "}
                    to generate your first SPEC.md, then advance by vertical slice after human gate
                    1.
                  </p>
                </div>
                <Button type="button" size="sm" onClick={() => setPreviewState("ready")}>
                  View sample slice data
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="error" className="mt-3">
              <Alert variant="destructive">
                <AlertCircle className="size-4" />
                <AlertTitle>Unable to load slice verification records</AlertTitle>
                <AlertDescription className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    The database did not respond or the query timed out (sample error state;
                    sensitive connection strings and internal stack traces are hidden).
                  </span>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setPreviewState("ready")}
                    className="w-fit shrink-0"
                  >
                    <RefreshCw className="size-3.5" />
                    Reload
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
              Built-in engineering guardrails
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
            Health check: <code>/api/health</code>
          </span>
        </div>
      </footer>
    </div>
  );
}
