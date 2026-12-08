import { index, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

export const workflowStageEnum = pgEnum("workflow_stage", [
  "spec",
  "design",
  "slice",
  "verify",
  "review",
  "release",
]);

export const gateStatusEnum = pgEnum("gate_status", ["pending", "passed", "failed"]);

/**
 * Starter Drizzle schema demonstrating Contract & Schema First conventions.
 * Replace or extend these tables during Stage 1 (SPEC.md) for your domain.
 */
export const featureSpecs = pgTable(
  "feature_specs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    stage: workflowStageEnum("stage").notNull().default("spec"),
    specPath: text("spec_path").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("feature_specs_stage_idx").on(table.stage)]
);

export const verificationRuns = pgTable(
  "verification_runs",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    featureSpecId: uuid("feature_spec_id")
      .notNull()
      .references(() => featureSpecs.id, { onDelete: "cascade" }),
    gateStatus: gateStatusEnum("gate_status").notNull().default("pending"),
    summary: text("summary").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("verification_runs_feature_idx").on(table.featureSpecId)]
);

export type FeatureSpecRow = typeof featureSpecs.$inferSelect;
export type NewFeatureSpecRow = typeof featureSpecs.$inferInsert;
export type VerificationRunRow = typeof verificationRuns.$inferSelect;
