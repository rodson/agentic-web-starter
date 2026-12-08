import { describe, expect, it } from "vitest";
import { isSafeNavigationUrl, validateSameOriginWrite } from "@/lib/security";

describe("validateSameOriginWrite", () => {
  it("allows requests with Sec-Fetch-Site: same-origin", () => {
    const req = new Request("https://example.com/api/items", {
      method: "POST",
      headers: { "sec-fetch-site": "same-origin" },
    });
    expect(validateSameOriginWrite(req)).toEqual({ ok: true });
  });

  it("allows requests with Sec-Fetch-Site: none", () => {
    const req = new Request("https://example.com/api/items", {
      method: "POST",
      headers: { "sec-fetch-site": "none" },
    });
    expect(validateSameOriginWrite(req)).toEqual({ ok: true });
  });

  it("blocks cross-site and same-site Sec-Fetch-Site requests", () => {
    for (const value of ["cross-site", "same-site", "unexpected"]) {
      const req = new Request("https://example.com/api/items", {
        method: "POST",
        headers: { "sec-fetch-site": value },
      });
      const result = validateSameOriginWrite(req);
      expect(result.ok).toBe(false);
      if (!result.ok) {
        expect(result.status).toBe(403);
      }
    }
  });

  it("allows non-browser requests without Sec-Fetch-Site or cookies", () => {
    const req = new Request("https://example.com/api/items", {
      method: "POST",
    });
    expect(validateSameOriginWrite(req)).toEqual({ ok: true });
  });

  it("blocks cookie-bearing requests without Sec-Fetch-Site when Origin is missing or null", () => {
    const missingOrigin = new Request("https://example.com/api/items", {
      method: "POST",
      headers: { cookie: "session=abc" },
    });
    expect(validateSameOriginWrite(missingOrigin).ok).toBe(false);

    const nullOrigin = new Request("https://example.com/api/items", {
      method: "POST",
      headers: { cookie: "session=abc", origin: "null" },
    });
    expect(validateSameOriginWrite(nullOrigin).ok).toBe(false);
  });

  it("allows cookie-bearing requests without Sec-Fetch-Site when a valid Origin is present", () => {
    const req = new Request("https://example.com/api/items", {
      method: "POST",
      headers: { cookie: "session=abc", origin: "https://app.example.com" },
    });
    expect(validateSameOriginWrite(req)).toEqual({ ok: true });
  });
});

describe("isSafeNavigationUrl", () => {
  it("allows relative and http(s) URLs", () => {
    expect(isSafeNavigationUrl("/specs/invoice-tracker")).toBe(true);
    expect(isSafeNavigationUrl("https://example.com/docs")).toBe(true);
    expect(isSafeNavigationUrl("http://127.0.0.1:41731")).toBe(true);
  });

  it("blocks unsafe schemes and protocol-relative redirects", () => {
    expect(isSafeNavigationUrl("")).toBe(false);
    expect(isSafeNavigationUrl("javascript:alert(1)")).toBe(false);
    expect(isSafeNavigationUrl("data:text/html,<script>alert(1)</script>")).toBe(false);
    expect(isSafeNavigationUrl("//evil.example.com")).toBe(false);
  });
});
