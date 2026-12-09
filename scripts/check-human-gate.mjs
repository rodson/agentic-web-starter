#!/usr/bin/env node
/**
 * CI wrapper for the Human Gate 1 invariant: src/ changes need an approved
 * spec, unless the PR declares the Fast track and includes a regression test.
 * Pure decision logic lives in human-gate.mjs and is unit tested.
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { evaluateHumanGate } from "./human-gate.mjs";

function changedFiles() {
  const base = process.env.GITHUB_BASE_REF || "main";
  try {
    return execFileSync("git", ["diff", "--name-only", `origin/${base}...HEAD`], {
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean);
  } catch {
    console.warn(`Could not diff against origin/${base}; skipping file-based gate.`);
    return [];
  }
}

function specStatuses() {
  const statuses = {};
  const root = "docs/specs";
  if (!fs.existsSync(root)) return statuses;
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const spec = path.join(root, entry.name, "SPEC.md");
    if (!fs.existsSync(spec)) continue;
    const match = fs
      .readFileSync(spec, "utf8")
      .match(/\*\*Status\*\*:\s*(Draft|Approved|Implemented)/);
    statuses[spec] = match?.[1] ?? "Unknown";
  }
  return statuses;
}

function prBody() {
  const number = process.env.GITHUB_PR_NUMBER;
  if (!number) return "";
  try {
    return execFileSync("gh", ["pr", "view", number, "--json", "body", "-q", ".body"], {
      encoding: "utf8",
    });
  } catch {
    console.warn("Could not read PR body via gh; treating it as empty.");
    return "";
  }
}

const result = evaluateHumanGate({
  changedFiles: changedFiles(),
  specStatuses: specStatuses(),
  prBody: prBody(),
});
console.log(`Human gate: ${result.ok ? "PASS" : "FAIL"} — ${result.reason}`);
if (!result.ok) process.exitCode = 1;
