#!/usr/bin/env node
/**
 * Dependency-free creator/adopter CLI for this starter kit.
 * Resolves the template root from its own location, so it works both from a
 * clone and (once published) from an npm tarball containing the same layout.
 */
import fs from "node:fs";
import path from "node:path";
import { copyFiltered } from "./template-copy.mjs";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
// From a clone: use the repo itself. From a published package: use `template/`.
const templateRoot = fs.existsSync(path.join(repoRoot, "AGENTS.md"))
  ? repoRoot
  : path.join(import.meta.dirname, "template");

const HARNESS_ENTRIES = [
  "AGENTS.md",
  "CLAUDE.md",
  ".agents",
  ".mcp.example.json",
  "docs",
  "scripts",
  "e2e",
  ".github",
  ".prettierrc",
  ".prettierignore",
  "eslint.config.mjs",
  "vitest.config.mts",
  "vitest.setup.ts",
  "vitest.server-only.ts",
  "playwright.config.ts",
  "components.json",
  "drizzle.config.ts",
  "drizzle",
  "docker-compose.yml",
  ".env.example",
];

function topLevelEntries() {
  return fs.readdirSync(templateRoot);
}

function sanitizeName(dir) {
  return (
    path
      .basename(path.resolve(dir))
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "") || "my-agentic-web-app"
  );
}

function syncClaudeSkills(resolved) {
  const skillsRoot = path.join(resolved, ".agents/skills");
  const linksRoot = path.join(resolved, ".claude/skills");
  if (!fs.existsSync(skillsRoot)) return;
  fs.mkdirSync(linksRoot, { recursive: true });
  for (const name of fs.readdirSync(skillsRoot)) {
    const link = path.join(linksRoot, name);
    if (fs.lstatSync(link, { throwIfNoEntry: false })) continue;
    fs.symlinkSync(path.join("..", "..", ".agents", "skills", name), link, "dir");
  }
}

function create(target, force) {
  const resolved = path.resolve(target);
  if (fs.existsSync(resolved) && fs.readdirSync(resolved).length > 0 && !force) {
    throw new Error(`Target already exists and is non-empty: ${resolved} (use --force to merge)`);
  }

  const result = copyFiltered(templateRoot, resolved, topLevelEntries(), force);
  const packagePath = path.join(resolved, "package.json");
  const manifest = JSON.parse(fs.readFileSync(packagePath, "utf8"));
  manifest.name = sanitizeName(resolved);
  manifest.version = "0.1.0";
  manifest.private = true;
  fs.writeFileSync(packagePath, `${JSON.stringify(manifest, null, 2)}\n`);

  // A new app starts with an empty living spec, not the template's own history.
  fs.writeFileSync(
    path.join(resolved, "docs/specs/CURRENT.md"),
    "# Current Capabilities (Living Spec)\n\nOne-line record of shipped behavior. Archive implemented change specs here with `npm run spec:archive -- <slug>`.\n\n## Capabilities\n\n- None yet. Start with `npm run feature:init -- <slug>`.\n"
  );
  fs.writeFileSync(
    path.join(resolved, "README.md"),
    fs.readFileSync(path.join(import.meta.dirname, "generated-readme.md"))
  );
  // npm drops .gitignore from tarballs; the packer ships it as _gitignore.
  const packedIgnore = path.join(resolved, "_gitignore");
  if (fs.existsSync(packedIgnore)) {
    if (!fs.existsSync(path.join(resolved, ".gitignore"))) {
      fs.renameSync(packedIgnore, path.join(resolved, ".gitignore"));
    } else {
      fs.rmSync(packedIgnore);
    }
  }
  syncClaudeSkills(resolved);

  console.log(`Created ${resolved} (${result.copied} entries, ${result.skipped} skipped).`);
  console.log(
    "Next: cd into it, run `npm install`, `npm run gate`, then `npm run feature:init -- <slug>`."
  );
}

function adopt(target, force) {
  const resolved = path.resolve(target);
  if (!fs.existsSync(path.join(resolved, "package.json"))) {
    throw new Error(`Not a project (missing package.json): ${resolved}`);
  }

  const result = copyFiltered(templateRoot, resolved, HARNESS_ENTRIES, force);
  console.log(
    `Adopted harness into ${resolved} (${result.copied} entries copied, ${result.skipped} existing skipped).`
  );
  console.log(
    "Existing files were left untouched. Use --force to overwrite colliding harness files."
  );
}

function main() {
  const [first, second, ...rest] = process.argv.slice(2);
  const isBareTarget = first !== undefined && !["create", "adopt", "--help", "-h"].includes(first);
  const command = isBareTarget ? "create" : first;
  const target = isBareTarget ? first : second;
  const force = (isBareTarget ? [second, ...rest] : rest).includes("--force");

  if (first?.startsWith("-")) {
    throw new Error(`Unknown option '${first}'. Use --help.`);
  }
  if (command === "--help" || command === "-h" || !command) {
    console.log(`Usage:
  create-agentic-web <target-dir> [--force]         Create a new app (default).
  create-agentic-web create <target-dir> [--force]  Explicit create.
  create-agentic-web adopt <existing-app> [--force] Add only the agent harness.

Neither command copies .git, node_modules, build artifacts, or .env.local.`);
    return;
  }
  if (!target) throw new Error(`Missing target directory for '${command}'.`);

  if (command === "create") create(target, force);
  else if (command === "adopt") adopt(target, force);
  else throw new Error(`Unknown command '${command}'. Use --help.`);
}

try {
  main();
} catch (error) {
  console.error(`create-agentic-web: ${error.message}`);
  process.exitCode = 1;
}
