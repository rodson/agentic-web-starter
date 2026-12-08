import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";

test.describe("Stage 4 Browser Verification Gate", () => {
  test("GET /api/health returns 200 with valid JSON contract", async ({ request }) => {
    const response = await request.get("/api/health");
    expect(response.status()).toBe(200);

    const body = (await response.json()) as {
      status: string;
      service: string;
      timestamp: string;
      database: string;
    };

    expect(body.status).toBe("ok");
    expect(body.service).toBe("agentic-web-starter");
    expect(["configured", "not_configured"]).toContain(body.database);
    expect(Number.isNaN(Date.parse(body.timestamp))).toBe(false);
  });

  test("renders reference workbench with zero console/network errors, responsive layout, and working interactions", async ({
    page,
  }, testInfo) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on("console", (msg) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    page.on("response", (response) => {
      if (response.status() >= 400) {
        failedResponses.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto("/", { waitUntil: "networkidle" });

    await expect(
      page.getByRole("heading", { level: 1, name: /6 阶段 AI Agent Web 开发固定工作流/i })
    ).toBeVisible();

    // Verify 6-stage interactive selector updates displayed skill contract
    await page.getByRole("tab", { name: /STAGE 04/i }).click();
    await expect(
      page.getByText(".agents/skills/04-browser-verify/SKILL.md", { exact: true })
    ).toBeVisible();

    // Verify Stage 2 Four-State reference tabs work end-to-end
    await page.getByRole("tab", { name: /Empty 空态/i }).click();
    await expect(page.getByText("尚未初始化任何业务功能规约")).toBeVisible();

    await page.getByRole("tab", { name: /Error 错误态/i }).click();
    await expect(page.getByRole("alert").filter({ hasText: "无法读取切片验证记录" })).toBeVisible();

    await page.getByRole("button", { name: /重新加载/i }).click();
    await expect(page.getByText("垂直切片交付状态（示例数据）")).toBeVisible();

    // Verify no horizontal overflow at current viewport (desktop 1280x800 or mobile 390x844)
    const overflowPx = await page.evaluate(() => {
      return document.documentElement.scrollWidth - window.innerWidth;
    });
    expect(overflowPx).toBeLessThanOrEqual(1);

    // Save full-page screenshot evidence for Stage 4 visual review
    const screenshotDir = path.join(process.cwd(), "artifacts", "verification");
    fs.mkdirSync(screenshotDir, { recursive: true });
    await page.screenshot({
      path: path.join(screenshotDir, `${testInfo.project.name}-home.png`),
      fullPage: true,
    });

    expect(consoleErrors, "Expected zero console.error logs").toEqual([]);
    expect(pageErrors, "Expected zero uncaught page errors").toEqual([]);
    expect(failedResponses, "Expected zero HTTP >= 400 responses").toEqual([]);
  });
});
