#!/usr/bin/env node
/** Copies the repo into a publishable template folder, excluding local state. */
import fs from "node:fs";
import path from "node:path";
import { copyFiltered } from "./template-copy.mjs";

const repoRoot = path.resolve(import.meta.dirname, "..", "..");
const output = path.resolve(process.argv[2] ?? path.join(import.meta.dirname, "template"));

if (
  output.startsWith(repoRoot + path.sep) &&
  output !== path.join(import.meta.dirname, "template")
) {
  console.error(`Refusing to write inside the repository: ${output}`);
  process.exit(1);
}

fs.rmSync(output, { recursive: true, force: true });
fs.mkdirSync(output, { recursive: true });

const { copied } = copyFiltered(repoRoot, output, fs.readdirSync(repoRoot), true);
console.log(`Packed ${copied} entries into ${output}`);
