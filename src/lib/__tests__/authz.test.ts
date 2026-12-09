import { describe, expect, it } from "vitest";
import { checkOwnership } from "@/lib/authz";

describe("checkOwnership", () => {
  it("rejects an anonymous caller with 401", () => {
    expect(checkOwnership(null, "user-1")).toEqual({
      ok: false,
      status: 401,
      reason: "Authentication required.",
    });
  });

  it("rejects access to another user's resource with 403 (anti-IDOR)", () => {
    expect(checkOwnership("user-2", "user-1")).toEqual({
      ok: false,
      status: 403,
      reason: "You do not have access to this resource.",
    });
  });

  it("allows the owner", () => {
    expect(checkOwnership("user-1", "user-1")).toEqual({ ok: true, userId: "user-1" });
  });
});
