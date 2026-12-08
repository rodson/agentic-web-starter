## Summary

<!-- Link the approved spec and summarize the vertical slice delivered -->

- **Spec**: `docs/specs/<slug>/SPEC.md`
- **Plan**: `docs/specs/<slug>/PLAN.md`
- **Changes**:

## Verification Evidence (Stage 4 — Required)

- [ ] `npm run gate` passed (`format:check`, `lint`, `typecheck`, `test`, `build`)
- [ ] `npm run verify:browser` passed across desktop (`1280x800`) and mobile (`390x844`)
- [ ] Zero console errors, zero uncaught page errors, zero unexpected 4xx/5xx requests
- [ ] Desktop & mobile screenshots attached below (for UI changes)

## Adversarial Review & Security (Stage 5 — Required)

- [ ] Independent clean-context review completed (`.agents/skills/05-adversarial-review/SKILL.md`)
- [ ] All mutating endpoints guarded with `validateSameOriginWrite(request)` and Zod validation
- [ ] No hardcoded secrets, secret logging, or destructive unapproved DB migrations

## Compounding Engineering (Stage 6)

- What recurring pitfall (if any) was turned into a test, lint rule, or `AGENTS.md` invariant?
