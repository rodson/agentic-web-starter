# SPEC: <Feature Title>

- **Slug**: `<slug>`
- **Date**: `<YYYY-MM-DD>`
- **Status**: Draft | Approved | Implemented

---

## 1. Problem & Goal

- **Target user**: Who uses this and in what context?
- **Core problem**: What pain point or workflow does this solve?
- **Success metric**: How do we know the shipped slice solves the problem?

## 2. Explicit Non-Goals (Out of Scope)

List what we will **NOT** build in this iteration to prevent scope creep:

- Non-goal 1:
- Non-goal 2:

## 3. User Flows & Edge States

### Primary Happy Path

1. Step 1
2. Step 2
3. Expected observable outcome

### Required UI & System States

- **Loading**:
- **Empty**:
- **Error / Retry**:
- **Responsive (Desktop `1280x800` & Mobile `390x844`)**:
- **Auth & Permission Boundaries** (if applicable):

## 4. Data Model & API Contracts (Contract First)

### Database Schema (`src/db/schema.ts`)

- Table(s), columns, constraints, indexes, and migration notes (additive / backward-compatible).

### Zod Contracts (`src/contracts/<slug>.ts`)

- Request payload schema (types, min/max bounds, enums).
- Response payload schema & error codes.

### Routes / Server Interfaces

- `GET /api/...`
- `POST /api/...` (must guard with `validateSameOriginWrite(request)` + Zod validation + auth/authz if applicable)

## 5. Vertical Slices

Break work into small end-to-end runnable slices:

- **Slice 1 (MVP end-to-end)**:
- **Slice 2**:

## 6. Verifiable Acceptance Criteria

Every item below must map to a Vitest or Playwright check whose **test title contains the AC id** (e.g. `it("AC-1 ...")`). Approved/Implemented specs are checked by `npm run guard` for missing AC traces.

- [ ] AC-1:
- [ ] AC-2:
- [ ] AC-3: Zero console errors, zero uncaught page errors, zero unexpected 4xx/5xx on desktop & mobile.

---

## Human Gate 1 Sign-off

- [ ] Scope, Non-goals, data schema, and acceptance criteria reviewed and approved before coding.
