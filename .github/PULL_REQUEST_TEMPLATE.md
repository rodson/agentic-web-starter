## Summary

<!-- Link the approved spec and summarize the vertical slice delivered -->

- **Track**: Full | Standard | Fast (see `docs/WORKFLOW.md`)
- **Spec**: `docs/specs/<slug>/SPEC.md` (or fast-path justification + regression test)
- **Plan**: `docs/specs/<slug>/PLAN.md`
- **Changes**:

## Verification Evidence (Stage 4 — Required)

- [ ] `npm run gate` passed (`format:check`, `lint`, `typecheck`, `test`, `build`)
- [ ] `npm run guard` passed (route write guards, spec placeholders, AC traceability, skill links)
- [ ] Every `AC-N` in the approved spec appears in a test title
- [ ] `npm run verify:browser` passed across desktop (`1280x800`) and mobile (`390x844`)
- [ ] Zero console errors, zero uncaught page errors, zero unexpected 4xx/5xx requests
- [ ] Desktop & mobile screenshots attached below (for UI changes)

## Adversarial Review & Security (Stage 5 — Required)

- [ ] Independent clean-context review completed (`.agents/skills/05-adversarial-review/SKILL.md`)
- [ ] All mutating endpoints guarded with `validateSameOriginWrite(request)` and Zod validation
- [ ] No hardcoded secrets, secret logging, or destructive unapproved DB migrations

## Compounding Engineering (Stage 6)

- [ ] Implemented spec archived with `npm run spec:archive` and `docs/specs/CURRENT.md` updated (or N/A for fast path)
- What recurring pitfall (if any) was turned into a test, lint rule, or `AGENTS.md` invariant?
