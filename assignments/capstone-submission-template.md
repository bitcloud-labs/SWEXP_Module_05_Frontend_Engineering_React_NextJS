# FORGE-9300 Capstone Submission — [Your Name]

**Date:** [date] · **Time spent:** [hours] · **App:** [repo/link]

## Executive summary
2–4 sentences: what you shipped, your architecture approach (the build order), and the headline result — what's production-ready and how you know.

## Per-phase release record
Repeat for each phase (A Shell/design system/components+state → B Boundary/data/forms → C Responsive/a11y → D Performance/release).

### Phase X — [name]
- **What I built:** [components/routes/data/forms/styles]
- **Key decisions & why:** [state location, server/client boundary, primitives, validation, etc.]
- **Evidence:** type-check result; Node tests for extracted logic; audits/measurements

```tsx
// representative code for this phase
```

## Architecture decisions
- **Component architecture:** how the UI decomposes; the design system primitives.
- **State architecture:** what's local vs Context, and why; what you deliberately did NOT globalize.
- **Server/client boundary:** the decision table; what stayed on the server and what left the bundle.
- **Data layer:** the typed functions + boundary guard; **a bad payload rejected** (paste the evidence).

## Forms
The production form's schema, derived type, per-field typed errors, and discriminated-union submission states; how errors are accessibly associated.

## Accessibility pass
Keyboard-only walkthrough findings; focus management (trap + restore); automated audit **before/after** counts; one issue only manual testing caught.

## Performance
Baseline (bundle/profiler/Vitals) → each optimization → **verified** before/after number. Note where moving work to the server beat a client optimization, and that any `useMemo` has correct deps.

## Production-readiness summary
What each quality bar guarantees and how you verified it. `tsc --noEmit` clean; no `any`.

## AI-usage log
| Asked | AI suggested | Verified (type-check/test/measure) | Outcome |
|-------|-------------|-------------------------------------|---------|
| | | | |
Include at least one case where a verifier **overruled** the AI (e.g. over-`'use client'`, untrusted payload, inaccessible control, unmeasured "optimization").

## Reflection
The integration decision with the widest blast radius; where a quality bar forced a change you'd have skipped under time pressure; how you'd ship the next product faster.

---
**Self-check vs rubric:** [ ] Component Architecture [ ] State Architecture [ ] Next.js Architecture [ ] Forms & Validation [ ] Accessibility [ ] Performance [ ] Documentation [ ] Engineering Judgment [ ] AI Workflow
