import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const repo = (p: string) => path.resolve(import.meta.dirname, "../..", p);

describe("public assets", () => {
  it("tracks all public image assets and ignores scratch dirs", () => {
    expect(fs.existsSync(repo("docs/assets/hero-desktop.png"))).toBe(true);
    expect(fs.existsSync(repo("docs/assets/hero-mobile.png"))).toBe(true);
    expect(fs.existsSync(repo("docs/assets/social-preview.png"))).toBe(true);
    expect(fs.readFileSync(repo(".gitignore"), "utf8")).toContain(".superpowers/");
  });

  it("resolves every relative image in both READMEs", () => {
    for (const name of ["README.md", "README.zh-CN.md"]) {
      const md = fs.readFileSync(repo(name), "utf8");
      const images = [...md.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map((m) => m[1]);
      expect(images.length).toBeGreaterThan(0);
      for (const src of images) {
        if (/^https?:/.test(src)) continue;
        expect(fs.existsSync(repo(src)), `${name}: ${src}`).toBe(true);
      }
    }
  });

  it("keeps the packed npm template out of vitest's scope", () => {
    expect(fs.readFileSync(repo("vitest.config.mts"), "utf8")).toContain(
      '"packages/create-agentic-web/template/**"'
    );
  });

  it("keeps the first-screen image within one viewport and entry links above it", () => {
    const png = fs.readFileSync(repo("docs/assets/hero-desktop.png"));
    expect(png.readUInt32BE(20)).toBeLessThanOrEqual(800);
    for (const name of ["README.md", "README.zh-CN.md"]) {
      const md = fs.readFileSync(repo(name), "utf8");
      expect(md.indexOf("docs/WALKTHROUGH")).toBeLessThan(
        md.indexOf("docs/assets/hero-desktop.png")
      );
    }
  });

  it("keeps one ordered publish checklist", () => {
    const launch = fs.readFileSync(repo("docs/LAUNCH.md"), "utf8");
    expect(launch).toContain(
      "npm publish packages/create-agentic-web --registry https://registry.npmjs.org"
    );
    expect(launch.indexOf("npm publish")).toBeLessThan(
      launch.indexOf("npx create-agentic-web@latest smoke-app")
    );
    for (const name of [
      "CONTRIBUTING.md",
      "packages/create-agentic-web/README.md",
      "docs/DEMO.md",
    ]) {
      const md = fs.readFileSync(repo(name), "utf8");
      expect(md, name).toContain("LAUNCH.md");
      expect(md, name).not.toContain("npm publish");
    }
  });

  it("documents executable walkthrough steps", () => {
    for (const name of ["docs/WALKTHROUGH.md", "docs/WALKTHROUGH.zh-CN.md", "docs/DEMO.md"]) {
      expect(fs.readFileSync(repo(name), "utf8"), name).toContain("**Status**: Implemented");
    }
    for (const name of ["docs/WALKTHROUGH.md", "docs/WALKTHROUGH.zh-CN.md"]) {
      const md = fs.readFileSync(repo(name), "utf8");
      expect(md, name).toContain("npx create-agentic-web@latest my-app");
      expect(md, name).toContain("npm run gate");
      expect(md.indexOf("**Status**: Implemented")).toBeLessThan(
        md.indexOf("npm run spec:archive")
      );
    }
  });

  it("keeps one canonical install command and no premature demo URL", () => {
    for (const name of ["README.md", "README.zh-CN.md"]) {
      const md = fs.readFileSync(repo(name), "utf8");
      expect(md).toContain("npx create-agentic-web@latest my-app");
      expect(md).not.toContain("create smoke-app");
      expect(md).not.toContain("demo.agentic-web.dev");
    }
  });
});
