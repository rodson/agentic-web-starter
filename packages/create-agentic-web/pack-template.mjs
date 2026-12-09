#!/usr/bin/env node
/** Copies the repo into a publishable template folder, excluding local state. */
import fs from "node:fs";
import path from "node:path";
import { copyFiltered } from "./template-copy.mjs";

/** Normalize symlinked ancestors (macOS /var -> /private/var) before comparing paths. */
function canonical(p) {
  let current = path.resolve(p);
  const tail = [];
  while (!fs.existsSync(current)) {
    tail.unshift(path.basename(current));
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  const base = fs.realpathSync.native(current);
  return tail.length ? path.join(base, ...tail) : base;
}

const repoRoot = canonical(path.resolve(import.meta.dirname, "..", ".."));
const canonicalTemplate = canonical(path.join(import.meta.dirname, "template"));
const output = canonical(process.argv[2] ?? path.join(import.meta.dirname, "template"));

if (
  output === repoRoot ||
  repoRoot.startsWith(output + path.sep) ||
  (output.startsWith(repoRoot + path.sep) && output !== canonicalTemplate)
) {
  console.error(`Refusing to write into the repository or its ancestors: ${output}`);
  process.exit(1);
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const { copied } = copyFiltered(repoRoot, output, fs.readdirSync(repoRoot), true);
// npm never packs .gitignore, so ship it under a name npm keeps; create() renames it.
fs.copyFileSync(path.join(repoRoot, ".gitignore"), path.join(output, "_gitignore"));
console.log(`Packed ${copied} entries into ${output}`);
