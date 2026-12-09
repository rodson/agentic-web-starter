import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const cli = path.resolve(import.meta.dirname, "../index.mjs");
const tempDirs: string[] = [];

function sandbox(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "create-web-"));
  tempDirs.push(dir);
  return dir;
}

function runCli(...args: string[]): string {
  return execFileSync(process.execPath, [cli, ...args], { encoding: "utf8" });
}

function exists(root: string, ...segments: string[]): boolean {
  return fs.existsSync(path.join(root, ...segments));
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("create command", () => {
  it("creates a runnable-looking copy with the target name and no local state", () => {
    const root = sandbox();
    const target = path.join(root, "my-new-app");

    runCli("create", target);

    expect(JSON.parse(fs.readFileSync(path.join(target, "package.json"), "utf8")).name).toBe(
      "my-new-app"
    );
    expect(exists(target, "AGENTS.md")).toBe(true);
    expect(exists(target, ".agents/skills/01-spec-clarify/SKILL.md")).toBe(true);
    expect(exists(target, "docs/specs/CURRENT.md")).toBe(true);
    expect(exists(target, "scripts/gate.sh")).toBe(true);
    expect(exists(target, ".env.example")).toBe(true);
    expect(exists(target, ".env.local")).toBe(false);
    expect(exists(target, ".git")).toBe(false);
    expect(exists(target, ".next")).toBe(false);
    expect(exists(target, "node_modules")).toBe(false);
    expect(exists(target, "packages")).toBe(false);
    expect(fs.readFileSync(path.join(target, "docs/specs/CURRENT.md"), "utf8")).toContain(
      "## Capabilities"
    );
  });

  it("refuses to overwrite a non-empty target unless --force is passed", () => {
    const root = sandbox();
    const target = path.join(root, "occupied");
    fs.mkdirSync(target);
    fs.writeFileSync(path.join(target, "keep.txt"), "mine");

    expect(() => runCli("create", target)).toThrow(/already exists|non-empty/);
    runCli("create", target, "--force");
    expect(exists(target, "AGENTS.md")).toBe(true);
    expect(exists(target, "keep.txt")).toBe(true);
  });
});

describe("adopt command", () => {
  it("layers the harness onto an existing app without clobbering its files", () => {
    const root = sandbox();
    const app = path.join(root, "existing-app");
    fs.mkdirSync(path.join(app, "src"), { recursive: true });
    fs.writeFileSync(path.join(app, "package.json"), '{"name":"existing-app"}');
    fs.writeFileSync(path.join(app, "AGENTS.md"), "# My own rules");
    fs.writeFileSync(path.join(app, "src/app.tsx"), "// my app");

    runCli("adopt", app);

    expect(fs.readFileSync(path.join(app, "AGENTS.md"), "utf8")).toBe("# My own rules");
    expect(exists(app, ".agents/skills/03-vertical-slice/SKILL.md")).toBe(true);
    expect(exists(app, "docs/WORKFLOW.md")).toBe(true);
    expect(exists(app, "src/app.tsx")).toBe(true);
    expect(exists(app, ".env.local")).toBe(false);
    expect(exists(app, "src/env.ts")).toBe(false);

    runCli("adopt", app, "--force");
    expect(fs.readFileSync(path.join(app, "AGENTS.md"), "utf8")).toContain("Agentic Web Starter");
  });

  it("refuses a target that is not a project", () => {
    const root = sandbox();
    const app = path.join(root, "empty");
    fs.mkdirSync(app);

    expect(() => runCli("adopt", app)).toThrow(/package.json/);
  });
});

describe("pack-template", () => {
  it("produces a publishable template without local state", () => {
    const root = sandbox();
    const output = path.join(root, "template");
    execFileSync(
      process.execPath,
      [path.resolve(import.meta.dirname, "../pack-template.mjs"), output],
      {
        encoding: "utf8",
      }
    );

    expect(exists(output, "AGENTS.md")).toBe(true);
    expect(exists(output, ".agents/skills/01-spec-clarify/SKILL.md")).toBe(true);
    expect(exists(output, "src/app/page.tsx")).toBe(true);
    expect(exists(output, ".env.local")).toBe(false);
    expect(exists(output, ".git")).toBe(false);
    expect(exists(output, "node_modules")).toBe(false);
  });
});

describe("default create mode", () => {
  it("treats a bare positional target as create", () => {
    const root = sandbox();
    const target = path.join(root, "my-app");
    runCli(target);
    expect(JSON.parse(fs.readFileSync(path.join(target, "package.json"), "utf8")).name).toBe(
      "my-app"
    );
    expect(exists(target, "AGENTS.md")).toBe(true);
  });

  it("keeps subcommands and --force working with a bare target", () => {
    const root = sandbox();
    const app = path.join(root, "existing-app");
    fs.mkdirSync(path.join(app), { recursive: true });
    fs.writeFileSync(path.join(app, "package.json"), '{"name":"existing-app"}');
    runCli("adopt", app);
    expect(exists(root, "adopt")).toBe(false);
    expect(exists(app, "AGENTS.md")).toBe(true);
    const target = path.join(root, "forced-app");
    runCli(target, "--force");
    expect(exists(target, "AGENTS.md")).toBe(true);
  });
});

describe("public-only assets stay out of generated projects", () => {
  it("creates a project with a generated-app README and no marketing assets", () => {
    const target = path.join(sandbox(), "clean-app");
    runCli(target);
    expect(exists(target, "docs/WORKFLOW.md")).toBe(true);
    expect(exists(target, ".agents/skills/01-spec-clarify/SKILL.md")).toBe(true);
    for (const p of [
      "docs/assets",
      "docs/superpowers",
      "docs/benchmark",
      "docs/DEMO.md",
      "docs/LAUNCH.md",
      "docs/WALKTHROUGH.md",
      ".superpowers",
      "README.zh-CN.md",
    ]) {
      expect(exists(target, p)).toBe(false);
    }
    expect(fs.readFileSync(path.join(target, "README.md"), "utf8")).toContain("Your app");
    expect(fs.readFileSync(path.join(target, "README.md"), "utf8")).not.toContain(
      "npx create-agentic-web@latest my-app"
    );
  });

  it("adopts only harness docs", () => {
    const app = path.join(sandbox(), "existing-app");
    fs.mkdirSync(app, { recursive: true });
    fs.writeFileSync(path.join(app, "package.json"), '{"name":"existing-app"}');
    runCli("adopt", app);
    expect(exists(app, "docs/WORKFLOW.md")).toBe(true);
    expect(exists(app, "docs/assets")).toBe(false);
    expect(exists(app, "docs/DEMO.md")).toBe(false);
  });

  it("packs a publishable template without public-only assets", () => {
    const output = path.join(sandbox(), "template");
    execFileSync(process.execPath, [
      path.resolve(import.meta.dirname, "../pack-template.mjs"),
      output,
    ]);
    expect(exists(output, "src/app/page.tsx")).toBe(true);
    expect(exists(output, "docs/superpowers")).toBe(false);
    expect(exists(output, "docs/assets")).toBe(false);
    expect(exists(output, ".superpowers")).toBe(false);
    expect(exists(output, "README.md")).toBe(false);
  });
});
