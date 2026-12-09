---
name: debug-systematic
description: Supplementary skill for any bug or unexpected behavior. Reproduce with a failing test, isolate the root cause, fix minimally, and encode the lesson as a regression check; feeds Stage 3 tests and Stage 4 gates.
---

# Systematic Debugging (Supplementary)

## Trigger

Use before proposing any fix for a bug, test failure, CI failure, or unexpected browser behavior. This skill supplements (never replaces) the 6-stage workflow.

## Protocol

1. **Reproduce first**: write a failing Vitest or Playwright test that shows the symptom. Run it and read the actual failure. A bug without a reproducible failing test is not yet understood.
2. **State the hypothesis** in one sentence, then instrument or bisect the smallest slice that distinguishes it from the alternatives.
3. **Find the root cause**, not the nearest symptom. Prefix instrumentation (logs, traces, screenshots) is temporary; remove it before finishing.
4. **Fix minimally**: change only what the failing test requires. Do not refactor adjacent code or add unrelated abstractions.
5. **Prove it**: run `npm run check:fast`, `npm run test`, and (for UI/route changes) `npm run gate` + `npm run verify:browser` with fresh output.
6. **Compound**: keep the regression test, then add the prevention at the highest-leverage layer (ESLint / Zod / architecture test first, then one line in `AGENTS.md`, then a skill checklist).

## Hard Exit Gate

- A previously failing test now passes and is committed with the fix.
- Root cause is stated in the PR/review report; no "try again" or speculative fixes.
- Stage 4 verification has been re-run after the fix.
