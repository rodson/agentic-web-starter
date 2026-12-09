# PLAN: <Feature Title>

- **Spec**: `docs/specs/<slug>/SPEC.md`
- **Date**: `<YYYY-MM-DD>`
- **Current Slice**: Slice 1

---

## 1. Slice Objective

One sentence describing the end-to-end user capability delivered by this slice.

## 2. Files to Create or Modify

- `src/contracts/<slug>.ts` — Zod input/output schemas
- `src/db/schema.ts` — Drizzle table changes (if needed)
- `src/app/api/<slug>/route.ts` — Route Handler(s)
- `src/components/<slug>/...` — UI components built on `src/components/ui/*`
- `src/app/<route>/page.tsx` — Page entry
- `e2e/<slug>.spec.ts` — Browser E2E regression tests

## 3. Technical & Security Notes

- Next.js 16 `cacheComponents` compliance (no `runtime`/`dynamic`/`revalidate` segment exports).
- State-changing endpoints guarded with `validateSameOriginWrite(request)` + Zod parsing + auth/authz.
- Database migration strategy (Expand & Contract; local fallback when `DATABASE_URL` is unset if applicable).

## 4. Verification Plan

1. **Test First (Red -> Green)**: write the failing test for each `AC-N` before implementation; name test titles with the AC id.
2. **Unit & Component (Vitest)**:
   - Contract validation (valid & invalid boundary payloads)
   - Security / error handling paths
   - Component state transitions (Ready / Loading / Empty / Error)
3. **Static & Build Gate**: `npm run gate`
4. **Browser E2E & Visual (Playwright)**: `npm run verify:browser` covering desktop (`1280x800`) and mobile (`390x844`).

## 5. Rollback Strategy

- How to revert safely (commit revert + additive migration policy).
