import "server-only";

import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { getDb } from "@/db";
import * as schema from "@/db/schema";
import { isAuthConfigured, parseEnv } from "@/env";

function createAuth() {
  const environment = parseEnv(process.env);
  return betterAuth({
    secret: environment.BETTER_AUTH_SECRET,
    baseURL: environment.BETTER_AUTH_URL,
    database: drizzleAdapter(getDb(), {
      provider: "pg",
      schema: {
        user: schema.users,
        session: schema.sessions,
        account: schema.accounts,
        verification: schema.verifications,
      },
    }),
    emailAndPassword: { enabled: true },
    plugins: [nextCookies()],
  });
}

type AuthInstance = ReturnType<typeof createAuth>;

let instance: AuthInstance | undefined;

/**
 * Lazy Better Auth instance. Auth is opt-in (DATABASE_URL + BETTER_AUTH_SECRET),
 * so a fresh clone can build and run without a database or secret configured.
 */
export function getAuth(): AuthInstance {
  const environment = parseEnv(process.env);
  if (!isAuthConfigured(environment)) {
    throw new Error(
      "Auth is not configured. Set DATABASE_URL and BETTER_AUTH_SECRET (at least 32 characters)."
    );
  }

  instance ??= createAuth();
  return instance;
}

/** Returns the authenticated user id, or null when auth is disabled/anonymous. */
export async function getSessionUserId(request: Request): Promise<string | null> {
  if (!isAuthConfigured(parseEnv(process.env))) {
    return null;
  }
  const session = await getAuth().api.getSession({ headers: request.headers });
  return session?.user.id ?? null;
}
