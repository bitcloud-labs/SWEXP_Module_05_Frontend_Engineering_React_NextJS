# Module Syllabus — Frontend Engineering with React & Next.js

## Description
A ticket-driven module that builds a **production frontend** for *Project Forge* on React and Next.js. Across 14 lessons and a capstone, you operate as a Frontend Engineer closing tickets that move from componentizing a legacy UI, through state and effects, the Next.js App Router and its server/client boundary, a typed validated data layer, a design system, production forms, and responsive/accessible/performant delivery — culminating in shipping the whole frontend. The emphasis is on **architecture and judgment**: UI = f(state), the compiler as a test harness, illegal states unrepresentable, semantic HTML first, and measure-first performance.

## Prerequisites
- Solid modern JavaScript (SWEXP Module 03) and TypeScript (SWEXP Module 04) — components are all typed.
- Comfort at a command line and basic Git (Modules 01–02).
- **Node.js** (LTS or newer) and **npm**.
- A TypeScript-aware editor and a modern browser with DevTools.

## Pacing Options

| Track | Cadence | Duration |
|-------|---------|----------|
| Intensive (bootcamp) | ~1 lesson/day; capstone over the last 4–5 days | ~3–4 weeks |
| Part-time (cohort) | 2 lessons/week | ~7–8 weeks |
| Self-paced | 1 lesson per sitting; capstone when ready | flexible |

Most lessons are 3–4 hours including the lab; the capstone is 14–18 hours.

## Module Arc

| Phase | Lessons | Focus |
|-------|---------|-------|
| Foundations | 0 | toolchain; the declarative component model |
| Components & State | 1–4 | components; useState/useReducer; effects; global state |
| Next.js Architecture | 5–7 | App Router; server/client boundary; data architecture |
| Product Surface | 8–9 | design system; production forms |
| Quality & Production | 10–12 | responsive; accessibility; performance |
| Capstone | 13 | ship the full Forge frontend with evidence |

## Lesson Structure
Every lesson follows the same shape: **Engineering Ticket → Business Context → Learning Objectives → Technical Deep Dive → Hands-on Labs → Engineering Investigation → AI Engineering Exercise → Assignment → Stretch Goal → Definition of Done → Reflection.**

## Labs
Every lab carries a running Forge frontend forward and is **verified two ways**: components are real `.tsx` type-checked with `tsc` against real React types (wrong props, illegal variants, client-only APIs in server components are compile errors), and pure logic (reducers, validators, custom-hook helpers, focus-trap math, memoized selectors) is unit-tested in Node. For the inherently-running-app parts (routing, the server/client boundary, responsive layout, the a11y/performance passes), you build and investigate in the dev server and browser. Set up React types once (lab-00) and reuse a fast type-check sandbox. Note `tsc file.ts` ignores `tsconfig.json` — use `tsc --noEmit` or `-p`.

## Deliverables
- **Per lesson:** a completed lab, an assignment via `assignments/submission-template.md`, and an engineering-notebook entry (what you built → evidence → fixes → AI log).
- **Capstone:** the working strict-typed Forge frontend, a release report proving each quality bar with evidence (architecture, a rejected bad payload, form states, an a11y before/after, performance baseline→change→result), and the notebook — per `assignments/capstone-brief.md`.

## Final Assessment
Graded against `ASSESSMENT_RUBRIC.md`: Component Architecture (15%), State Architecture (10%), Next.js Architecture (15%), Forms & Validation (10%), Accessibility (10%), Performance (15%), Documentation (10%), Engineering Judgment (10%), AI Workflow (5%).

## Support Materials
- `resources/` — setup; component patterns; state management; hooks & effects; App Router; server/client components; data fetching; design system; forms & validation; responsive engineering; accessibility checklist; performance checklist; AI-workflow guide; notebook template.
- `dashboard.html` — an interactive progress tracker.
- `solutions/` — worked solutions (type-check / Node-test reproducible) to check against.
- `instructor-notes/` — per-lesson facilitation guidance.

## Academic & Professional Integrity
AI assistance is **encouraged**, used as a professional would: every use follows **draft → verify (type-check + test + measure) → log.** The recurring failures to catch — over-using `'use client'`, trusting a data payload, boolean-soup form state, inaccessible `<div>` buttons, unmeasured "optimizations" — are exactly what the verifiers exist to surface. Unverified AI output in deliverables counts against you.
