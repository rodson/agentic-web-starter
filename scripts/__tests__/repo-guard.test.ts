import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  findSpecViolations,
  findUnguardedMutations,
  findUntracedAcceptanceCriteria,
  getSpecStatus,
} from "../repo-guard";

const repoRoot = path.resolve(import.meta.dirname, "../..");

function filesUnder(root: string, fileName: string): string[] {
  if (!fs.existsSync(root)) return [];
  const found: string[] = [];
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const fullPath = path.join(root, entry.name);
    if (entry.isDirectory()) found.push(...filesUnder(fullPath, fileName));
    else if (entry.name === fileName) found.push(fullPath);
  }
  return found;
}

describe("findUnguardedMutations", () => {
  it("returns nothing for a GET-only route handler", () => {
    expect(
      findUnguardedMutations("export async function GET() { return Response.json({}); }")
    ).toEqual([]);
  });

  it("returns nothing when a POST handler calls the same-origin guard", () => {
    expect(
      findUnguardedMutations(
        `export async function POST(request: Request) {
          const check = validateSameOriginWrite(request);
          if (!check.ok) return Response.json({ error: check.reason }, { status: 403 });
        }`
      )
    ).toEqual([]);
  });

  it("flags each mutation export that lacks the guard", () => {
    expect(
      findUnguardedMutations(
        `export async function POST(request: Request) {}
         export const DELETE = async () => {};`
      )
    ).toEqual(["DELETE", "POST"]);
  });
});

describe("findSpecViolations", () => {
  it("accepts a completed approved spec", () => {
    expect(
      findSpecViolations(
        "# SPEC: Invoice Tracker\n\n- **Status**: Approved\n\n## 1. Problem\n- **Target user**: freelancers\n"
      )
    ).toEqual([]);
  });

  it("flags placeholders and TODO markers", () => {
    expect(
      findSpecViolations("# SPEC: <slug>\n\n- **Status**: Draft\n\nTODO: decide auth")
    ).toEqual(["contains unresolved placeholder <slug>", "contains TBD/TODO marker"]);
  });

  it("flags a spec whose status is missing or invalid", () => {
    expect(findSpecViolations("# SPEC: Invoice Tracker\n\nNo status line\n")).toEqual([
      "missing a valid **Status** (Draft | Approved | Implemented)",
    ]);
  });
});

describe("repository invariants", () => {
  it("guards every state-changing route handler", () => {
    const violations = filesUnder(path.join(repoRoot, "src/app"), "route.ts").flatMap((file) =>
      findUnguardedMutations(fs.readFileSync(file, "utf8")).map(
        (method) => `${path.relative(repoRoot, file)}: ${method}`
      )
    );
    expect(violations).toEqual([]);
  });

  it("keeps every feature spec free of placeholders", () => {
    const violations = filesUnder(path.join(repoRoot, "docs/specs"), "SPEC.md").flatMap((file) =>
      findSpecViolations(fs.readFileSync(file, "utf8")).map(
        (issue) => `${path.relative(repoRoot, file)}: ${issue}`
      )
    );
    expect(violations).toEqual([]);
  });

  it("exposes every skill to Claude Code through .claude/skills", () => {
    const skillRoot = path.join(repoRoot, ".agents/skills");
    const skillDirs = fs
      .readdirSync(skillRoot, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    expect(skillDirs.filter((entry) => /^\d\d-/.test(entry))).toHaveLength(6);
    expect(skillDirs).toContain("debug-systematic");

    for (const skill of skillDirs) {
      const link = path.join(repoRoot, ".claude/skills", skill);
      expect(fs.lstatSync(link).isSymbolicLink(), `${link} should be a symlink`).toBe(true);
      expect(fs.realpathSync(link)).toBe(fs.realpathSync(path.join(skillRoot, skill)));
    }
  });

  it("requires implemented specs to map every AC to a test", () => {
    const testSources = [
      "it('AC-1 creates a note', () => {})",
      "test('AC-3 rejects guests', () => {})",
    ];
    expect(
      findUntracedAcceptanceCriteria(
        "- **Status**: Implemented\n- [ ] AC-1: create a note\n- [ ] AC-3: reject guests",
        testSources
      )
    ).toEqual([]);
    expect(
      findUntracedAcceptanceCriteria(
        "- **Status**: Implemented\n- [ ] AC-1: create\n- [ ] AC-2: delete",
        testSources
      )
    ).toEqual(["AC-2"]);
  });

  it("reads the spec status for workflow gating", () => {
    expect(getSpecStatus("- **Status**: Approved")).toBe("Approved");
    expect(getSpecStatus("- **Status**: Draft")).toBe("Draft");
    expect(getSpecStatus("no status")).toBeNull();
  });
});

describe("repository truth & traceability", () => {
  it("traces every AC of approved or implemented specs to a test", () => {
    const testFiles = [
      ...filesUnder(path.join(repoRoot, "src"), "route.test.ts"),
      ...[
        "e2e/api-guards.spec.ts",
        "e2e/smoke.spec.ts",
        "scripts/__tests__/repo-guard.test.ts",
      ].map((file) => path.join(repoRoot, file)),
    ];
    const sources = testFiles.map((file) => fs.readFileSync(file, "utf8"));
    const violations = filesUnder(path.join(repoRoot, "docs/specs"), "SPEC.md").flatMap((file) => {
      const markdown = fs.readFileSync(file, "utf8");
      const status = getSpecStatus(markdown);
      if (status === "Draft" || status === null) return [];
      return findUntracedAcceptanceCriteria(markdown, sources).map(
        (id) => `${path.relative(repoRoot, file)}: ${id} has no matching test`
      );
    });
    expect(violations).toEqual([]);
  });

  it("keeps a living spec of current capabilities", () => {
    const current = path.join(repoRoot, "docs/specs/CURRENT.md");
    expect(fs.existsSync(current)).toBe(true);
    expect(fs.readFileSync(current, "utf8")).toContain("## Capabilities");
  });
});
