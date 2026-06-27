# Assignments — Frontend Engineering with React & Next.js

Each lesson has an assignment described in its `Lesson_NN.md`. Submit every one using `submission-template.md`, and back every claim with evidence — `tsc --noEmit` for contracts, Node tests for pure logic, audits/measurements for UX.

| File | Purpose |
|------|---------|
| `submission-template.md` | per-lesson submission format |
| `capstone-brief.md` | the full FORGE-9300 frontend-release specification |
| `capstone-submission-template.md` | the capstone release-report format |

## What every submission must include
- **What you built** and *why this shape* — state location, server/client boundary, component/primitive decisions.
- **Evidence:** the type-check result and any contract errors confirmed; Node test output for extracted logic; audits/measurements where the claim is about UX.
- **The fix at the cause** — no `any`, no silenced errors, no workarounds.
- **AI-usage log:** draft → verify (type-check + test + measure) → log.
- **Clean commits** (your Module 02 Git skills apply).

## Grading
Against `../ASSESSMENT_RUBRIC.md`. The recurring standard: **UI = f(state); the compiler is a test harness; make illegal states unrepresentable; semantic HTML first, ARIA to fill gaps; measure first, optimize second.**
