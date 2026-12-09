import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const verifyBrowserScript = path.resolve(import.meta.dirname, "../../../scripts/verify-browser.sh");

const tempDirs: string[] = [];

interface Harness {
  cwd: string;
  npmCalls: () => string[];
}

/**
 * Runs the real verify-browser.sh against a sandbox where `npm` is a stub that
 * records invocations, so we assert on observable behavior instead of script text.
 */
function createHarness(
  options: { devOnlyBuild?: boolean; productionBuild?: boolean } = {}
): Harness {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "verify-browser-"));
  tempDirs.push(cwd);

  const binDir = path.join(cwd, "bin");
  const logPath = path.join(cwd, "npm-calls.log");
  fs.mkdirSync(binDir);
  fs.writeFileSync(
    path.join(binDir, "npm"),
    `#!/usr/bin/env bash\nprintf '%s\\n' "$*" >> "${logPath}"\n`,
    { mode: 0o755 }
  );

  if (options.devOnlyBuild || options.productionBuild) {
    fs.mkdirSync(path.join(cwd, ".next"));
  }
  if (options.devOnlyBuild) {
    fs.mkdirSync(path.join(cwd, ".next", "dev"));
  }
  if (options.productionBuild) {
    fs.writeFileSync(path.join(cwd, ".next", "BUILD_ID"), "test-build-id");
  }

  return {
    cwd,
    npmCalls: () =>
      fs.existsSync(logPath) ? fs.readFileSync(logPath, "utf8").trim().split("\n") : [],
  };
}

function runVerifyBrowser(cwd: string, extraEnv: Record<string, string> = {}): void {
  execFileSync("bash", [verifyBrowserScript], {
    cwd,
    env: {
      ...process.env,
      PATH: `${path.join(cwd, "bin")}:${process.env.PATH}`,
      PLAYWRIGHT_SKIP_WEBSERVER: "1",
      ...extraEnv,
    },
    encoding: "utf8",
  });
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("scripts/verify-browser.sh", () => {
  it("builds production output when .next contains only dev server artifacts", () => {
    const harness = createHarness({ devOnlyBuild: true });

    runVerifyBrowser(harness.cwd);

    expect(harness.npmCalls()).toEqual(["run build", "run test:e2e"]);
  });

  it("builds production output by default even when .next/BUILD_ID exists", () => {
    const harness = createHarness({ productionBuild: true });

    runVerifyBrowser(harness.cwd);

    expect(harness.npmCalls()).toEqual(["run build", "run test:e2e"]);
  });

  it("reuses an existing production build only when explicitly asked", () => {
    const harness = createHarness({ productionBuild: true });

    runVerifyBrowser(harness.cwd, { PLAYWRIGHT_SKIP_BUILD: "1" });

    expect(harness.npmCalls()).toEqual(["run test:e2e"]);
  });

  it("still builds when a build was skipped but no production build exists", () => {
    const harness = createHarness({ devOnlyBuild: true });

    runVerifyBrowser(harness.cwd, { PLAYWRIGHT_SKIP_BUILD: "1" });

    expect(harness.npmCalls()).toEqual(["run build", "run test:e2e"]);
  });
});
