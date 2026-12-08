import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";

type DatabaseInstance = NodePgDatabase<typeof schema>;

declare global {
  var __agenticStarterPool: Pool | undefined;
  var __agenticStarterDb: DatabaseInstance | undefined;
}

export function isDatabaseConfigured(): boolean {
  const url = process.env.DATABASE_URL?.trim();
  return Boolean(url && url.length > 0);
}

/**
 * Lazy singleton Drizzle client. Reads DATABASE_URL strictly from process.env
 * with no hardcoded fallback and never logs connection strings.
 */
export function getDb(): DatabaseInstance {
  const connectionString = process.env.DATABASE_URL?.trim();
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
