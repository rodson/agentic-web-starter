#!/usr/bin/env node
/**
 * Dependency-free creator/adopter CLI for this starter kit.
 * Resolves the template root from its own location, so it works both from a
 * clone and (once published) from an npm tarball containing the same layout.
 */
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
// From a clone: use the repo itself. From a published package: use `template/`.
const templateRoot = fs.existsSync(path.join(repoRoot, "AGENTS.md"))
  ? repoRoot
  : path.join(import.meta.dirname, "template");
const EXCLUDE = new Set([
  ".git",
  "node_modules",
  ".next",
  "artifacts",
  "coverage",
  "test-results",
  "playwright-report",
  ".vercel",
  ".claude",
  "packages",
  ".DS_Store",
]);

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

function isEnvLocal(name) {
  return name.startsWith(".env") && name !== ".env.example";
}

function copyEntries(sourceRoot, target, names, overwrite) {
  fs.mkdirSync(target, { recursive: true });
  let copied = 0;
  let skipped = 0;
  for (const name of names) {
    if (EXCLUDE.has(name) || isEnvLocal(name)) continue;
    const from = path.join(sourceRoot, name);
    if (!fs.existsSync(from)) continue;
    const to = path.join(target, name);
    if (fs.existsSync(to) && !overwrite) {
      skipped += 1;
      continue;
    }
    fs.cpSync(from, to, { recursive: true, force: true, dereference: false });
    copied += 1;
  }
  return { copied, skipped };
}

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

function create(target, force) {
  const resolved = path.resolve(target);
  if (fs.existsSync(resolved) && fs.readdirSync(resolved).length > 0 && !force) {
    throw new Error(`Target already exists and is non-empty: ${resolved} (use --force to merge)`);
  }

  const result = copyEntries(templateRoot, resolved, topLevelEntries(), force);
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

  const result = copyEntries(templateRoot, resolved, HARNESS_ENTRIES, force);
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
