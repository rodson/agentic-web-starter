import { describe, expect, it } from "vitest";
import { GET, POST } from "../route";

function request(body: unknown, fetchSite = "same-origin"): Request {
  return new Request("http://127.0.0.1:41731/api/example/notes", {
    method: "POST",
    headers: { "content-type": "application/json", "sec-fetch-site": fetchSite },
    body: JSON.stringify(body),
  });
}

describe("example notes route", () => {
  it("rejects a cross-site write before touching the body", async () => {
    const response = await POST(request({ title: "valid" }, "cross-site"));
    expect(response.status).toBe(403);
    await expect(response.json()).resolves.toEqual({
      error: "Cross-site state-changing request rejected.",
    });
  });

  it("rejects an invalid body with 400 before requiring auth", async () => {
    const response = await POST(request({ title: "  " }));
    expect(response.status).toBe(400);
  });

  it("rejects a client-supplied ownerId", async () => {
    const response = await POST(request({ title: "valid", ownerId: "someone-else" }));
    expect(response.status).toBe(400);
  });

  it("returns 503 for reads and valid writes when auth is not configured", async () => {
    const read = await GET(new Request("http://127.0.0.1:41731/api/example/notes"));
    expect(read.status).toBe(503);

    const write = await POST(request({ title: "valid" }));
    expect(write.status).toBe(503);
  });
});
