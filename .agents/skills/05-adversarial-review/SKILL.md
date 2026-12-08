---
name: 05-adversarial-review
description: Stage 5 of the fixed web app workflow. Perform an independent adversarial code, security, and spec-compliance review in a fresh context to catch bugs, auth/CSRF/XSS/SQLi vulnerabilities, and scope drift before merge or deploy.
---

# Stage 5: Independent Adversarial Review

## Trigger

Use after Stage 4 (`04-browser-verify`) passes and before opening a PR or deploying.

## Core Rule: Context Isolation

Do **not** review code in the same long coding session that authored it. Launch a **fresh agent session or read-only review subagent** that inspects only:

- `git diff` against the base branch
- `docs/specs/<slug>/SPEC.md` and `PLAN.md`
- `AGENTS.md` and `docs/DESIGN_SYSTEM.md`

## Adversarial Checklist

Audit every category and record concrete `file:line` findings using `docs/templates/REVIEW_REPORT.md`:

1. **Security & Data Safety**
   - **Secrets**: No hardcoded API keys/passwords/tokens; no secrets logged; no secrets under `NEXT_PUBLIC_*`.
   - **CSRF / Cross-Site Writes**: Every mutating Route Handler calls `validateSameOriginWrite(request)` (`Sec-Fetch-Site` check; never compares `Origin` against `Host`).
   - **Auth & Authz**: Protected routes authenticate the caller and verify resource ownership (no IDOR).
   - **Injection**: Parameterized Drizzle queries only (no raw user input in SQL); no unsanitized HTML (`dangerouslySetInnerHTML`); safe URL schemes (block `javascript:`/`data:`); no shell/path traversal.
   - **Resource & Error Safety**: Input sizes bounded in Zod; error responses do not leak stack traces or internal env values.
2. **Correctness & Next.js 16 Boundaries**
   - No disallowed route segment config exports under `cacheComponents: true`.
   - Clean Server/Client component boundaries; no hydration mismatches (`Date.now()`/`Math.random()` during SSR render).
   - Async error handling, race conditions, and partial failure states handled cleanly.
3. **Spec Compliance & YAGNI**
   - Every Acceptance Criterion in `SPEC.md` is met and tested.
   - No unrequested abstractions, dead code, or drift into Non-goals.
4. **UI & Accessibility**
   - Ready, Loading, Empty, Error states all present; semantic controls and keyboard navigation intact.

## Severity & Exit Gate

- **Blocker**: Security vulnerability, data corruption, crash, missing required behavior, or failing gate. **Must be fixed** in Stage 3 and **re-verified** through Stage 4.
- **Major**: Edge-case bug, missing test coverage, accessibility defect, or significant maintainability issue. Fix before release unless explicitly accepted by the human reviewer.
- **Minor**: Small polish items; fix if trivial or defer.
- **Human Gate**: Present the summary + any high-risk changes (auth, billing, irreversible schema migrations, external side effects) for final human sign-off.
