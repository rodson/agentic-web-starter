#!/usr/bin/env node
/** Copies the repo into a publishable template folder, excluding local state. */
import fs from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const output = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "template"));

const EXCLUDE = new Set([
  ".git",
  "node_modules",
  ".next",
  "artifacts",
  "coverage",
  "test-results",
  "playwright-report",
  ".vercel",
  "packages",
  ".DS_Store",
]);

if (
  output.startsWith(repoRoot + path.sep) &&
  output !== path.join(import.meta.dirname, "template")
) {
  console.error(`Refusing to write inside the repository: ${output}`);
  process.exit(1);
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

let copied = 0;
for (const name of fs.readdirSync(repoRoot)) {
  if (EXCLUDE.has(name) || (name.startsWith(".env") && name !== ".env.example")) continue;
  fs.cpSync(path.join(repoRoot, name), path.join(output, name), {
    recursive: true,
    dereference: false,
  });
  copied += 1;
}
console.log(`Packed ${copied} entries into ${output}`);
