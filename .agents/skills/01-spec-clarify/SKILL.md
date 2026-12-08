---
name: 01-spec-clarify
description: Stage 1 of the fixed web app workflow. Reverse-interview the user, eliminate ambiguity, define Non-goals, data/API contracts, vertical slices, and verifiable acceptance criteria in docs/specs/<slug>/SPEC.md before writing code.
---

# Stage 1: Spec Clarification & Contract Definition

## Trigger

Use at the start of any new web app or non-trivial feature, before touching UI components, API routes, or database tables.

## Protocol

1. **Initialize spec folder**
   - Pick a short lowercase kebab-case slug (e.g. `invoice-tracker`, `team-bookmarks`).
   - Run `npm run feature:init -- <slug>` to scaffold `docs/specs/<slug>/SPEC.md` and `PLAN.md`.
2. **Reverse-interview before writing**
   - Identify gaps across: target user & primary job-to-be-done, data persistence & ownership, auth/permissions, external integrations, failure/empty states, and explicit Non-goals.
   - Ask concise, high-leverage clarifying questions (prefer multiple-choice options with a recommended default). Do not ask questions whose answers can be inferred from the repo.
3. **Write `docs/specs/<slug>/SPEC.md`**
   - Fill every section from `docs/templates/SPEC.md`:
     - Problem & Outcome
     - Explicit **Non-Goals** (to prevent scope creep and over-engineering)
     - **Data Model & Contract** (Drizzle table shapes + Zod request/response schemas)
     - **User Flows & Edge States** (Happy path, Loading, Empty, Error, Auth/Permission boundaries)
     - **Vertical Slices** (ordered end-to-end slices where Slice 1 is the smallest runnable end-to-end value)
     - **Acceptance Criteria** (concrete, testable checks for Vitest & Playwright)
4. **Self-review the spec**
   - Scan for `TBD`, `TODO`, vague adjectives ("fast", "nice", "intuitive"), or contradictory requirements. Resolve all ambiguity inline.

## Hard Exit Gate

- `docs/specs/<slug>/SPEC.md` exists and contains zero placeholders (`TBD`/`TODO`).
- Data contracts, Non-goals, and at least one verifiable vertical slice are defined.
- **Human Gate 1**: Present a concise summary of `SPEC.md` and wait for explicit user approval before entering Stage 2 or Stage 3.
