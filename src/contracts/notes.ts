import { z } from "zod";

/** Owner is never accepted from the client: it is derived from the session. */
export const createNoteInputSchema = z.strictObject({
  title: z.string().trim().min(1).max(120),
});

export type CreateNoteInput = z.infer<typeof createNoteInputSchema>;

export const noteResponseSchema = z.object({
  id: z.uuid(),
  title: z.string(),
  createdAt: z.string().datetime(),
});

export type NoteResponse = z.infer<typeof noteResponseSchema>;

export const notesResponseSchema = z.object({
  notes: z.array(noteResponseSchema),
});
