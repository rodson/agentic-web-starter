import { z } from "zod";

export const workflowStageSchema = z.enum([
  "spec",
  "design",
  "slice",
  "verify",
  "review",
  "release",
]);

export type WorkflowStageId = z.infer<typeof workflowStageSchema>;

export const gateStatusSchema = z.enum(["pending", "passed", "failed"]);

export type GateStatus = z.infer<typeof gateStatusSchema>;

export const createFeatureSpecInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug must be at least 2 characters")
    .max(64, "Slug must be at most 64 characters")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters")
    .max(120, "Title must be at most 120 characters"),
  stage: workflowStageSchema.default("spec"),
});

export type CreateFeatureSpecInput = z.infer<typeof createFeatureSpecInputSchema>;

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.literal("agentic-web-starter"),
  timestamp: z.string().datetime(),
  database: z.enum(["configured", "not_configured"]),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
