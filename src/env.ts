import { z } from "zod";

/**
 * Startup-time environment contract. Import `env` from server code instead of
 * reading `process.env` directly so misconfiguration fails fast and loudly.
 */
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url({ protocol: /^postgres(?:ql)?$/ }).optional(),
  BETTER_AUTH_SECRET: z.string().min(32).optional(),
  BETTER_AUTH_URL: z.url().optional(),
});

export type Env = z.infer<typeof envSchema>;

export function parseEnv(source: Record<string, string | undefined>): Env {
  const normalized = {
    ...source,
    // `.env.example` ships empty values; treat whitespace-only as unset.
    DATABASE_URL: source.DATABASE_URL?.trim() || undefined,
    BETTER_AUTH_SECRET: source.BETTER_AUTH_SECRET?.trim() || undefined,
    BETTER_AUTH_URL: source.BETTER_AUTH_URL?.trim() || undefined,
  };

  const result = envSchema.safeParse(normalized);
  if (!result.success) {
    throw new Error(`Invalid environment configuration:\n${z.prettifyError(result.error)}`);
  }

  return result.data;
}

export const env = parseEnv(process.env);

/** Auth stays opt-in so a fresh clone still builds without a database or secret. */
export function isAuthConfigured(environment: Env): boolean {
  return Boolean(environment.BETTER_AUTH_SECRET && environment.DATABASE_URL);
}
