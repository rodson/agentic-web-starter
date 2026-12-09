import { expect, test } from "@playwright/test";

const notesUrl = "/api/example/notes";

test.describe("API guard rails", () => {
  test("rejects cross-site writes before touching the body", async ({ request }) => {
    const response = await request.post(notesUrl, {
      headers: { "sec-fetch-site": "cross-site" },
      data: { title: "should never be created" },
    });
    expect(response.status()).toBe(403);
    expect(await response.json()).toEqual({ error: "Cross-site state-changing request rejected." });
  });

  test("rejects invalid and over-posted note payloads", async ({ request }) => {
    for (const payload of [{ title: "  " }, { title: "valid", ownerId: "someone-else" }]) {
      const response = await request.post(notesUrl, {
        headers: { "sec-fetch-site": "same-origin" },
        data: payload,
      });
      expect(response.status()).toBe(400);
    }
  });

  test("never exposes notes to an anonymous caller", async ({ request }) => {
    const read = await request.get(notesUrl);
    expect([401, 503]).toContain(read.status());

    const write = await request.post(notesUrl, {
      headers: { "sec-fetch-site": "same-origin" },
      data: { title: "anonymous note" },
    });
    expect([401, 503]).toContain(write.status());
  });
});

test.describe("auth handler", () => {
  test("mounts /api/auth/* and applies the cross-site write guard", async ({ request }) => {
    const crossSite = await request.post("/api/auth/sign-up/email", {
      headers: { "sec-fetch-site": "cross-site" },
      data: { email: "nobody@example.com", password: "password123", name: "Nobody" },
    });
    // 503 locally (auth opt-in), 403 in CI (auth enabled, guard wins).
    expect([403, 503]).toContain(crossSite.status());

    const session = await request.get("/api/auth/get-session");
    expect([200, 503]).toContain(session.status());
  });
});
