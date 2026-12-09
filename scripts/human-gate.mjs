/** Pure decision logic for the CI human-gate check (see check-human-gate.mjs). */
const APPROVAL_REQUIRED =
  "src/ changes require an approved SPEC (**Status**: Approved | Implemented) or **Track**: Fast with a regression test.";

export function evaluateHumanGate(input) {
  if (!input.changedFiles.some((file) => file.startsWith("src/"))) {
    return { ok: true, reason: "No src/ changes; human gate not required." };
  }

  if (/\*\*Track\*\*:\s*Fast/i.test(input.prBody) || /Track:\s*Fast/i.test(input.prBody)) {
    const hasRegressionTest = input.changedFiles.some(
      (file) => /\.test\.(ts|tsx|mjs)$/.test(file) || /^e2e\/.*\.spec\.ts$/.test(file)
    );
    return hasRegressionTest
      ? { ok: true, reason: "Fast track with a regression test in the diff." }
      : { ok: false, reason: "Fast track requires a changed test file in the diff." };
  }

  const approved = Object.values(input.specStatuses).some(
    (status) => status === "Approved" || status === "Implemented"
  );
  return approved
    ? { ok: true, reason: "Approved/implemented SPEC present for src/ changes." }
    : { ok: false, reason: APPROVAL_REQUIRED };
}
