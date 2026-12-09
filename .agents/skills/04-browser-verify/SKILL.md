---
name: 04-browser-verify
description: Stage 4 of the fixed web app workflow. Run the full deterministic local gate (Prettier, ESLint, TypeScript, Vitest, Next.js build) and execute real-browser Playwright E2E verification across desktop and mobile with zero console/network errors.
---

# Stage 4: Automated Verification & Browser Closed Loop

## Trigger

Use after completing every vertical slice, after any bugfix, and before entering Stage 5 (Adversarial Review) or claiming work is complete.

## Protocol

1. **Run the full deterministic build & test gate**
   - Execute `npm run gate` (`./scripts/gate.sh`), which runs in order:
     1. `npm run format:check` (Prettier)
     2. `npm run lint` (ESLint)
     3. `npm run typecheck` (`next typegen && tsc --noEmit`)
     4. `npm run test` (Vitest)
     5. `npm run build` (Next.js production build)
   - If formatting fails, run `npm run format` and re-run `npm run gate`. Never bypass or silence checks.
2. **Run real-browser verification**
   - Ensure `e2e/` includes tests for every new critical user journey from `SPEC.md`.
   - Execute `npm run verify:browser` (`./scripts/verify-browser.sh`) to build fresh production output (reused only when `PLAYWRIGHT_SKIP_BUILD=1` right after a successful `npm run build`), boot it on a dedicated loopback port (`127.0.0.1:41732`, overridable via `PLAYWRIGHT_PORT`), and run Playwright across **desktop (`1280x800`)** and **mobile (`390x844`)**. It never reuses the dev server, so the evidence always reflects a production build.
3. **Enforce strict browser assertions**
   - **Zero** `console.error` messages and **zero** uncaught `pageerror` exceptions.
   - **Zero** unexpected HTTP `4xx` / `5xx` responses on page load and user journeys.
   - No horizontal overflow on desktop or mobile viewports.
   - Core interactive controls work via accessible roles/labels.
4. **Inspect visual evidence**
   - Inspect screenshots saved under `artifacts/verification/` (e.g. desktop & mobile full-page captures) to catch layout overlap, truncation, contrast, or spacing defects that DOM assertions miss.
   - Promote any newly discovered interactive bug into a permanent test case in `e2e/`.

## Hard Exit Gate

- Fresh execution of `npm run gate` exited `0` (verified in the current turn).
- Fresh execution of `npm run verify:browser` exited `0` across both desktop and mobile projects.
- Screenshots visually inspected with no broken layout or clipped content.
- Never claim "passing" or "done" based on memory or partial checks.
