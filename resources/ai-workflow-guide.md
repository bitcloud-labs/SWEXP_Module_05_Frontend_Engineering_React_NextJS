# AI Workflow Guide — Draft → Verify → Log

Frontend work gives you three mechanical verifiers: the **type-checker** (component contracts), **tests** (pure logic), and **measurements** (a11y audits, performance numbers). Use them — don't take the AI's word.

## The loop
1. **Draft.** Ask the AI for a component, hook, data function, form schema, or fix.
2. **Verify.**
   - **Type-check** it against real React types (`tsc --noEmit`) — wrong props, illegal variants, client-only APIs in server components are caught.
   - **Test** the extracted pure logic in Node (reducers, validators, focus-trap math, selectors).
   - **Measure** where the claim is about UX (run the a11y audit, take a before/after performance number).
3. **Log.** Record what you asked, what each verifier said, where the AI was right, where it was overruled.

## Where AI most often goes wrong here
- Over-uses `'use client'` (drags the tree into the bundle).
- Trusts a data payload (`as`) instead of validating at the boundary.
- Boolean-soup form state instead of a discriminated union.
- `<div onClick>` buttons / missing labels / no focus management.
- "Optimizations" (blanket `useMemo`) with no measurement, sometimes with stale-dep bugs.
- Index keys in dynamic lists.

## The golden rule
A component that doesn't type-check isn't done; a UX claim without a measurement isn't proven. The compiler, the tests, and the audit are the arbiters — not confidence.
