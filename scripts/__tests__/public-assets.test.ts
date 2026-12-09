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

  it("keeps one canonical install command and no premature demo URL", () => {
    for (const name of ["README.md", "README.zh-CN.md"]) {
      const md = fs.readFileSync(repo(name), "utf8");
      expect(md).toContain("npx create-agentic-web@latest my-app");
      expect(md).not.toContain("create smoke-app");
      expect(md).not.toContain("demo.agentic-web.dev");
    }
  });
});
