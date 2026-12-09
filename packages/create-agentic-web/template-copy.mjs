#!/usr/bin/env node
/**
 * Single source of truth for what a generated/adopted app receives.
 * Public-repo-only assets and local state never leave this repository.
 */
import fs from "node:fs";
import path from "node:path";

export const PUBLIC_ONLY_PATHS = [
  ".superpowers",
  "README.md",
  "README.zh-CN.md",
  "CHANGELOG.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "docs/assets",
  "docs/benchmark",
  "docs/superpowers",
  "docs/DEMO.md",
  "docs/LAUNCH.md",
  "docs/WALKTHROUGH.md",
  "docs/WALKTHROUGH.zh-CN.md",
  // Repo-only invariant test: generated apps have no public README/assets.
  "scripts/__tests__/public-assets.test.ts",
];

const LOCAL_STATE = new Set([
  ".git",
  "node_modules",
  ".next",
  "artifacts",
  "coverage",
  "test-results",
  "playwright-report",
  ".vercel",
  "packages",
  ".claude",
  ".DS_Store",
]);

/** True when a POSIX-style repo-relative path must never be copied into an app. */
export function isExcluded(relativePath) {
  const rel = relativePath
    .split(path.sep)
    .join("/")
    .replace(/^\/+|\/+$/g, "");
  const segments = rel.split("/");
  if (segments.some((segment) => LOCAL_STATE.has(segment))) return true;
  if (segments.some((segment) => segment.startsWith(".env") && segment !== ".env.example")) {
    return true;
  }
  return [...LOCAL_STATE, ...PUBLIC_ONLY_PATHS].some(
    (excluded) => rel === excluded || rel.startsWith(`${excluded}/`)
  );
}

function copyTree(from, to, relPath, overwrite) {
  const stat = fs.lstatSync(from);
  if (stat.isDirectory() && !stat.isSymbolicLink()) {
    fs.mkdirSync(to, { recursive: true });
    for (const name of fs.readdirSync(from)) {
      const childRel = `${relPath}/${name}`;
      if (isExcluded(childRel)) continue;
      copyTree(path.join(from, name), path.join(to, name), childRel, overwrite);
    }
    return;
  }
  if (fs.existsSync(to) && !overwrite) return;
  fs.cpSync(from, to, { recursive: true, force: true, dereference: false });
}

/**
 * Copy the requested top-level entries, filtering nested entries by isExcluded.
 * Counts top-level entries only, so CLI output stays stable.
 */
export function copyFiltered(sourceRoot, target, names, overwrite) {
  fs.mkdirSync(target, { recursive: true });
  let copied = 0;
  let skipped = 0;
  for (const name of names) {
    if (isExcluded(name)) continue;
    const from = path.join(sourceRoot, name);
    if (!fs.existsSync(from)) continue;
    const to = path.join(target, name);
    const isDirectory = fs.lstatSync(from).isDirectory();
    if (!isDirectory && fs.existsSync(to) && !overwrite) {
      skipped += 1;
      continue;
    }
    copyTree(from, to, name, overwrite);
    copied += 1;
  }
  return { copied, skipped };
}
