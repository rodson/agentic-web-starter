import { boolean, index, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";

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

/**
 * Better Auth core tables (opt-in). Column keys must match the field names the
 * Drizzle adapter expects; SQL column names use snake_case.
 */
export const users = pgTable("user", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const sessions = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
  },
  (table) => [index("session_user_idx").on(table.userId)]
);

export const accounts = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at", { withTimezone: true }),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at", { withTimezone: true }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull(),
  },
  (table) => [index("account_user_idx").on(table.userId)]
);

export const verifications = pgTable("verification", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

/** Example protected resource: demonstrates ownership checks (anti-IDOR). */
export const notes = pgTable(
  "notes",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    ownerId: text("owner_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index("notes_owner_idx").on(table.ownerId)]
);
