import { afterEach, describe, expect, it } from "vitest";
import { createFeatureSpecInputSchema, healthResponseSchema } from "@/contracts/workflow";
import { getDb, isDatabaseConfigured } from "@/db";

describe("workflow Zod contracts", () => {
  it("accepts valid kebab-case feature spec inputs and applies default stage", () => {
    const parsed = createFeatureSpecInputSchema.parse({
      slug: "invoice-tracker",
      title: "Invoice Tracker MVP",
    });

    expect(parsed).toEqual({
      slug: "invoice-tracker",
      title: "Invoice Tracker MVP",
      stage: "spec",
    });
  });

  it("rejects invalid slugs and empty titles", () => {
    const invalidSlug = createFeatureSpecInputSchema.safeParse({
      slug: "Invalid Slug!",
      title: "Valid Title",
    });
    expect(invalidSlug.success).toBe(false);

    const shortTitle = createFeatureSpecInputSchema.safeParse({
      slug: "valid-slug",
      title: "A",
    });
    expect(shortTitle.success).toBe(false);
  });

  it("validates health response contract", () => {
    const valid = healthResponseSchema.safeParse({
      status: "ok",
      service: "agentic-web-starter",
      timestamp: "2026-12-08T07:30:00.000Z",
      database: "not_configured",
    });
    expect(valid.success).toBe(true);
  });
});

describe("database configuration guard", () => {
  const originalUrl = process.env.DATABASE_URL;

  afterEach(() => {
    if (originalUrl === undefined) {
      delete process.env.DATABASE_URL;
    } else {
      process.env.DATABASE_URL = originalUrl;
    }
  });

  it("reports unconfigured and throws a clear error when DATABASE_URL is absent", () => {
    delete process.env.DATABASE_URL;
    expect(isDatabaseConfigured()).toBe(false);
    expect(() => getDb()).toThrow(/DATABASE_URL is not configured/);
  });
});
