import { eq } from "drizzle-orm";
import { createNoteInputSchema, noteResponseSchema, notesResponseSchema } from "@/contracts/notes";
import { getDb } from "@/db";
import { notes } from "@/db/schema";
import { isAuthConfigured, parseEnv } from "@/env";
import { getSessionUserId } from "@/lib/auth";
import { validateSameOriginWrite } from "@/lib/security";

/**
 * Reference vertical slice: same-origin write guard -> Zod contract -> auth ->
 * owner-scoped Drizzle query. Replace/delete when building your own features.
 */
const selectedFields = {
  id: notes.id,
  title: notes.title,
  createdAt: notes.createdAt,
};

function notConfigured(): Response {
  return Response.json(
    { error: "Auth is not configured. Set DATABASE_URL and BETTER_AUTH_SECRET." },
    { status: 503 }
  );
}

function unauthenticated(): Response {
  return Response.json({ error: "Authentication required." }, { status: 401 });
}

export async function GET(request: Request): Promise<Response> {
  if (!isAuthConfigured(parseEnv(process.env))) return notConfigured();
  const userId = await getSessionUserId(request);
  if (!userId) return unauthenticated();

  const rows = await getDb().select(selectedFields).from(notes).where(eq(notes.ownerId, userId));

  return Response.json(
    notesResponseSchema.parse({
      notes: rows.map((row) => ({ ...row, createdAt: row.createdAt.toISOString() })),
    })
  );
}

export async function POST(request: Request): Promise<Response> {
  const sameOrigin = validateSameOriginWrite(request);
  if (!sameOrigin.ok) {
    return Response.json({ error: sameOrigin.reason }, { status: sameOrigin.status });
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = createNoteInputSchema.safeParse(rawBody);
  if (!parsed.success) {
    return Response.json({ error: "Invalid note payload." }, { status: 400 });
  }

  if (!isAuthConfigured(parseEnv(process.env))) return notConfigured();
  const userId = await getSessionUserId(request);
  if (!userId) return unauthenticated();

  const [row] = await getDb()
    .insert(notes)
    .values({ ownerId: userId, title: parsed.data.title })
    .returning(selectedFields);

  return Response.json(
    noteResponseSchema.parse({ ...row, createdAt: row.createdAt.toISOString() }),
    { status: 201 }
  );
}
