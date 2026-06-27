# Learner Guide — Frontend Engineering with React & Next.js

## You are a frontend engineer shipping a product
Every lesson is an **engineering ticket** on *Project Forge*. Approach each as real work: understand what's being asked, build it declaratively (UI = f(state)), type-check the contracts, test the logic, measure the UX where it matters, and document your reasoning. The goal isn't memorizing React APIs — it's the architecture and judgment to ship a frontend a team can operate.

## The ideas that matter most
- **UI = f(state).** You never poke the DOM; you change state and let React render. Every screen is some state.
- **The compiler is a test harness.** A component's props are a contract `tsc` enforces. Predict the diagnostic before you run it.
- **Make illegal states unrepresentable** (from Module 04): literal-union props, discriminated-union form/submit state, typed variants.
- **Semantic HTML first, ARIA to fill gaps.** Accessibility is a requirement; most of it is free from the right element.
- **Measure first, optimize second.** No performance change without a before/after number.

## How each lesson works
1. **Read the ticket and the deep dive.**
2. **Do the lab.** Build it, **predict** the type-check/test result, then verify.
3. **Investigate** — push from "it renders" to "I can show the contract failing, the bad payload rejected, the audit passing, the number improving."
4. **Run the AI exercise** — draft → verify → log, deliberately.
5. **Submit the assignment** and **update your notebook.**
6. **Check the solution** to validate your reasoning — after you've done the work.

Track progress in `dashboard.html`.

## What every assignment must include
- **What you built** and *why this shape* — state location, server/client boundary, primitives, validation.
- **Evidence:** the type-check result and confirmed contract errors; Node test output; audits/measurements where the claim is about UX.
- **The fix at the cause** — no `any`, no silenced errors.
- **AI-usage log:** draft → verify → log.
- **Clean commits** (Module 02 habits).

## Using AI responsibly
AI drafts fast and confidently, and is sometimes wrong in ways the framework punishes at runtime. You have three mechanical checks: the type-checker, Node tests, and measurements (a11y audits, performance numbers). The recurring failures to catch: over-`'use client'`, trusting payloads, boolean-soup state, inaccessible controls, unmeasured "optimizations." `resources/ai-workflow-guide.md` maps them.

## The standard
A component that doesn't type-check isn't done; a UX claim without a measurement isn't proven. The compiler, the tests, and the audit are the arbiters — not confidence.

## How you're graded
Against `ASSESSMENT_RUBRIC.md` — on architecture, state, the Next.js boundary, forms, accessibility, and performance, with evidence. A pretty screen that fails a keyboard pass or ships an untrusted payload scores poorly.
