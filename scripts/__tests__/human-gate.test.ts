import { describe, expect, it } from "vitest";
import { evaluateHumanGate } from "../human-gate.mjs";

const srcChange = ["src/app/page.tsx"];

describe("evaluateHumanGate", () => {
  it("does not require approval for docs/CI-only changes", () => {
    expect(
      evaluateHumanGate({ changedFiles: ["README.md"], specStatuses: {}, prBody: "" })
    ).toEqual({ ok: true, reason: "No src/ changes; human gate not required." });
  });

  it("accepts src changes with an approved spec", () => {
    const result = evaluateHumanGate({
      changedFiles: srcChange,
      specStatuses: { "docs/specs/team-bookmarks/SPEC.md": "Approved" },
      prBody: "**Track**: Standard",
    });
    expect(result.ok).toBe(true);
  });

  it("rejects src changes whose only spec is a draft", () => {
    expect(
      evaluateHumanGate({
        changedFiles: srcChange,
        specStatuses: { "docs/specs/team-bookmarks/SPEC.md": "Draft" },
        prBody: "**Track**: Standard",
      })
    ).toEqual({
      ok: false,
      reason:
        "src/ changes require an approved SPEC (**Status**: Approved | Implemented) or **Track**: Fast with a regression test.",
    });
  });

  it("allows the fast track only when a test changed too", () => {
    expect(
      evaluateHumanGate({
        changedFiles: srcChange,
        specStatuses: {},
        prBody: "**Track**: Fast\nBugfix",
      }).ok
    ).toBe(false);
    expect(
      evaluateHumanGate({
        changedFiles: [...srcChange, "src/lib/__tests__/bug.test.ts"],
        specStatuses: {},
        prBody: "**Track**: Fast\n- [ ] AC-1 regression test",
      }).ok
    ).toBe(true);
  });
});
