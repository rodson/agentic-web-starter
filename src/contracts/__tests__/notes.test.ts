import { describe, expect, it } from "vitest";
import { createNoteInputSchema, noteResponseSchema } from "@/contracts/notes";

describe("createNoteInputSchema", () => {
  it("trims and accepts a bounded title", () => {
    expect(createNoteInputSchema.parse({ title: "  Sprint checklist  " })).toEqual({
      title: "Sprint checklist",
    });
  });

  it("rejects empty and oversized titles", () => {
    expect(createNoteInputSchema.safeParse({ title: "   " }).success).toBe(false);
    expect(createNoteInputSchema.safeParse({ title: "x".repeat(121) }).success).toBe(false);
  });

  it("rejects unexpected extra keys", () => {
    expect(createNoteInputSchema.safeParse({ title: "Valid", ownerId: "attacker" }).success).toBe(
      false
    );
  });
});

describe("noteResponseSchema", () => {
  it("accepts a persisted note and rejects a malformed one", () => {
    const note = {
      id: "2a3c4d5e-1111-4111-8111-111111111111",
      title: "Sprint checklist",
      createdAt: "2026-12-09T09:00:00.000Z",
    };
    expect(noteResponseSchema.parse(note)).toEqual(note);
    expect(noteResponseSchema.safeParse({ ...note, id: "not-a-uuid" }).success).toBe(false);
  });
});
