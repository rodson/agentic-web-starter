import { toNextJsHandler } from "better-auth/next-js";
import { isAuthConfigured, parseEnv } from "@/env";
import { getAuth } from "@/lib/auth";
import { validateSameOriginWrite } from "@/lib/security";

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

/**
 * Better Auth handler mounted at /api/auth/* with the repo's cross-site write
 * guard applied on top (Better Auth's own origin checks remain in effect).
 */
async function handleAuth(request: Request): Promise<Response> {
  if (!isAuthConfigured(parseEnv(process.env))) {
    return Response.json(
      { error: "Auth is not configured. Set DATABASE_URL and BETTER_AUTH_SECRET." },
      { status: 503 }
    );
  }

  if (MUTATING_METHODS.has(request.method)) {
    const sameOrigin = validateSameOriginWrite(request);
    if (!sameOrigin.ok) {
      return Response.json({ error: sameOrigin.reason }, { status: sameOrigin.status });
    }
  }

  // Every verb maps to the same underlying handler; the method is read from Request.
  return toNextJsHandler(getAuth()).GET(request);
}

export const GET = handleAuth;
export const POST = handleAuth;
export const PATCH = handleAuth;
export const PUT = handleAuth;
export const DELETE = handleAuth;
