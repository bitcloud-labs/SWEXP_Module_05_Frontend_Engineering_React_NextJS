# Capstone — FORGE-9300: Ship the Project Forge Frontend

**Epic:** FORGE-9300 · **Role:** Frontend Engineer (release owner)

This is the integrated exercise: **no new concepts**, but you assemble the module — typed components, a
derived selector, a boundary data guard, and a discriminated-union form state — into one strict, type-safe
file. The full Forge **app + release report + engineering notebook** are built and submitted via the LMS using
[`../capstone-submission-template.md`](../capstone-submission-template.md); the code below is the part the
autograder scores.

## What you do
Implement every `// TODO` in [`src/forge.tsx`](src/forge.tsx):

| Concern | What to do | From |
| --- | --- | --- |
| Derived state | `visibleSorted(orders, filter)` — filter + sort desc, immutable | lab-02 / lab-12 |
| Boundary | `isOrder` guard + `parseOrders` (keep only valid, no `as`) | lab-07 |
| Forms | `submitReducer` — the `idle→submitting→success\|error` machine | lab-09 |
| Presentation | `toneFor` + the `StatusBadge` component | lab-00 / lab-01 / lab-08 |

```bash
npx vitest run assignments/capstone     # behaviour (+ component render)
npm run test:types                       # the type-level contracts
npm run check                            # strict, clean
```

## Definition of done
- All capstone tests pass and the project type-checks clean — **zero** `any` / `as` / `@ts-ignore`.
- Your LMS release report proves each quality bar with evidence (architecture, server/client boundary, a rejected bad payload, the form states, an accessibility pass, and before/after performance numbers).

## The standard
UI = f(state); the compiler is a test harness; make illegal states unrepresentable; semantic HTML first, ARIA to fill gaps; measure first, optimize second.
