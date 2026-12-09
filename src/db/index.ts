import "server-only";

import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { parseEnv } from "@/env";
import { Pool } from "pg";
import * as schema from "./schema";

type DatabaseInstance = NodePgDatabase<typeof schema>;

declare global {
  var __agenticStarterPool: Pool | undefined;
  var __agenticStarterDb: DatabaseInstance | undefined;
}

export function isDatabaseConfigured(): boolean {
  return Boolean(parseEnv(process.env).DATABASE_URL);
}

/**
 * Lazy singleton Drizzle client. Reads DATABASE_URL through the Zod env contract
 * with no hardcoded fallback and never logs connection strings. Re-reading the
 * environment at call time keeps startup validation and lazy initialization in sync.
 */
export function getDb(): DatabaseInstance {
  const connectionString = parseEnv(process.env).DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not configured. Set DATABASE_URL in your environment before querying PostgreSQL."
    );
  }

  if (!globalThis.__agenticStarterDb) {
    const pool =
      globalThis.__agenticStarterPool ??
      new Pool({
        connectionString,
        max: 10,
      });

    if (process.env.NODE_ENV !== "production") {
      globalThis.__agenticStarterPool = pool;
    }

    globalThis.__agenticStarterDb = drizzle(pool, { schema });
  }

  return globalThis.__agenticStarterDb;
}
