import { describe, expect, it } from "vitest";
import { isAuthConfigured, parseEnv } from "@/env";

const validPostgresUrl = "postgresql://postgres:postgres@127.0.0.1:5432/app_dev";

describe("parseEnv", () => {
  it("accepts a valid PostgreSQL URL and defaults NODE_ENV", () => {
    expect(parseEnv({ DATABASE_URL: validPostgresUrl })).toEqual({
      NODE_ENV: "development",
      DATABASE_URL: validPostgresUrl,
    });
  });

  it("treats an empty DATABASE_URL as unconfigured", () => {
    expect(parseEnv({ DATABASE_URL: "   " }).DATABASE_URL).toBeUndefined();
  });

  it("rejects a non-PostgreSQL DATABASE_URL with a readable error", () => {
    expect(() => parseEnv({ DATABASE_URL: "https://example.com/db" })).toThrow(
      /Invalid environment configuration[\s\S]*DATABASE_URL/
    );
  });

  it("rejects an unknown NODE_ENV", () => {
    expect(() => parseEnv({ NODE_ENV: "staging" })).toThrow(/NODE_ENV/);
  });

  it("rejects a BETTER_AUTH_SECRET shorter than 32 characters", () => {
    expect(() => parseEnv({ BETTER_AUTH_SECRET: "too-short" })).toThrow(/BETTER_AUTH_SECRET/);
  });
});

describe("isAuthConfigured", () => {
  it("requires both a secret and a database URL", () => {
    expect(isAuthConfigured(parseEnv({}))).toBe(false);
    expect(isAuthConfigured(parseEnv({ BETTER_AUTH_SECRET: "x".repeat(32) }))).toBe(false);
    expect(isAuthConfigured(parseEnv({ DATABASE_URL: validPostgresUrl }))).toBe(false);
    expect(
      isAuthConfigured(
        parseEnv({ DATABASE_URL: validPostgresUrl, BETTER_AUTH_SECRET: "x".repeat(32) })
      )
    ).toBe(true);
  });
});
