import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

const archiveScript = path.resolve(import.meta.dirname, "../../scripts/archive-spec.sh");
const tempDirs: string[] = [];

function createRepo(status: string, slug = "invoice-tracker"): string {
  const repo = fs.mkdtempSync(path.join(os.tmpdir(), "spec-archive-"));
  tempDirs.push(repo);
  fs.mkdirSync(path.join(repo, "docs/specs/archive"), { recursive: true });
  fs.mkdirSync(path.join(repo, "docs/specs", slug));
  fs.writeFileSync(
    path.join(repo, "docs/specs", slug, "SPEC.md"),
    `# SPEC: Invoice Tracker\n\n- **Status**: ${status}\n\n- [ ] AC-1: create invoice\n`
  );
  fs.writeFileSync(path.join(repo, "docs/specs", slug, "PLAN.md"), "# PLAN\n");
  fs.writeFileSync(
    path.join(repo, "docs/specs/CURRENT.md"),
    "# Current Capabilities\n\n## Capabilities\n"
  );
  return repo;
}

function runArchive(repo: string, slug: string) {
  return execFileSync("bash", [archiveScript, slug], { cwd: repo, encoding: "utf8" });
}

afterEach(() => {
  for (const dir of tempDirs.splice(0)) fs.rmSync(dir, { recursive: true, force: true });
});

describe("scripts/archive-spec.sh", () => {
  it("refuses to archive a spec that is not implemented", () => {
    const repo = createRepo("Approved");

    expect(() => runArchive(repo, "invoice-tracker")).toThrow(/must have .*Implemented/);
    expect(fs.existsSync(path.join(repo, "docs/specs/invoice-tracker/SPEC.md"))).toBe(true);
  });

  it("moves an implemented spec to the archive and updates the living spec", () => {
    const repo = createRepo("Implemented");

    runArchive(repo, "invoice-tracker");

    expect(fs.existsSync(path.join(repo, "docs/specs/invoice-tracker"))).toBe(false);
    const archived = fs.readdirSync(path.join(repo, "docs/specs/archive"));
    expect(archived).toHaveLength(1);
    expect(fs.existsSync(path.join(repo, "docs/specs/archive", archived[0], "SPEC.md"))).toBe(true);
    expect(fs.readFileSync(path.join(repo, "docs/specs/CURRENT.md"), "utf8")).toContain(
      "invoice-tracker"
    );
  });

  it("rejects an invalid slug", () => {
    const repo = createRepo("Implemented");
    expect(() => runArchive(repo, "../escape")).toThrow(/Invalid feature slug/);
  });
});
