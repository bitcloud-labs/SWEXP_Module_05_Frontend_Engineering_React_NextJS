# Capstone Brief — FORGE-9300: Ship the Project Forge Frontend

> **Epic:** FORGE-9300 · **Role:** Frontend Engineer (release owner) · **Est. time:** 14–18 hours (staged) · **Submission:** `capstone-submission-template.md`

## The situation
*Project Forge* has been diagnosed (Module 03) and made type-safe (Module 04). Now you ship its frontend to production: a real React/Next.js product — dashboard, orders list, order detail, settings — that a team can operate. You integrate everything from this module into one coherent, strict-typed, accessible, fast application, and you prove each quality bar with evidence.

The capstone introduces **no new concepts.** It tests **integration, architecture, and judgment**: every decision (where state lives, where the server/client boundary sits, what to memoize, how to model a form) interacts with the others, and quality bars like accessibility and performance can't be bolted on at the end.

## Product scope
A working Forge frontend with at least:
- **Dashboard** (`/`) — orders overview, filterable/interactive.
- **Orders** (`/orders`) — list with server-fetched, validated data; loading/empty/error states.
- **Order detail** (`/orders/[id]`) — dynamic route.
- **Settings** (`/settings`) — a production form (validation, typed errors, modeled submission states).
- Shared **app shell** (root + nested layouts), a small **design system** (tokens + primitives), global **theme** via Context.

## Build order (follow it)
1. **Shell & design system** — App Router structure, root/nested layouts, tokens + primitives. (Lessons 5, 8)
2. **Components & state** — build the screens from typed components with correct state architecture (local vs Context). (Lessons 1–4)
3. **Rendering boundary & data** — server components by default, client leaves where needed; a typed data layer that validates at the boundary. (Lessons 6, 7)
4. **Forms** — production form(s) with schema validation, typed per-field errors, discriminated-union submission states. (Lesson 9)
5. **Responsive & accessible** — mobile-first fluid layouts; keyboard + screen-reader support; focus management. (Lessons 10, 11)
6. **Performance & release** — measure, optimize the real bottlenecks, verify; assemble the release report. (Lesson 12)

Keep the app type-checking throughout; commit in small, verified increments.

## Phases (stage the work)
- **Phase A — Shell, design system, components/state.**
- **Phase B — Boundary, data, forms.**
- **Phase C — Responsive, accessibility.**
- **Phase D — Performance, release report.**

## Acceptance criteria → rubric mapping
| Acceptance criterion | Rubric category |
|----------------------|-----------------|
| Typed, single-responsibility components + a design system | Component Architecture (15%) |
| State architected correctly (local/colocated; Context for global; no needless globals) | State Architecture (10%) |
| App Router used; server/client boundary drawn deliberately; data layer typed & validated | Next.js Architecture (15%) |
| Production form: schema validation, typed accessible errors, modeled submission states | Forms & Validation (10%) |
| Keyboard-operable, screen-reader-perceivable; focus managed; AA contrast | Accessibility (10%) |
| Measured performance: baseline → optimization → verified result | Performance (15%) |
| Release report documents each bar with evidence | Documentation (10%) |
| Sound, justified architecture decisions; no over-engineering; no `any` | Engineering Judgment (10%) |
| AI used as draft → verify → log | AI Workflow (5%) |

## Deliverables
1. **The working app** — strict TypeScript, `tsc --noEmit` clean, runs with `npm run dev`/`build`. Reuse the lab generators for the legacy markup, data payloads, and forms so the build is reproducible.
2. **A release report** proving each quality bar with evidence: the component/state architecture and why; the server/client boundary decisions; the data layer with a rejected bad payload; the form states; an accessibility pass (keyboard + automated audit, before/after); and performance measurements (baseline → optimization → verified result).
3. **The engineering notebook**, including the **AI-usage log**.
4. **A "production-readiness" summary** — what each quality bar guarantees and how you verified it.

## Definition of done
- [ ] App built from typed components + a design system
- [ ] State architected correctly (local vs global justified)
- [ ] App Router with a deliberate server/client boundary
- [ ] Typed data layer with boundary validation (bad payload rejected, shown)
- [ ] Production form: schema validation, typed accessible errors, modeled submission states
- [ ] Responsive (no overflow), accessible (keyboard + audit), performance-measured
- [ ] Whole app type-checks under strict TS; release report + notebook + AI log complete and reproducible

## The standard
UI = f(state); the compiler is a test harness; illegal states unrepresentable; semantic HTML first, ARIA to fill gaps; **measure first, optimize second.** A green type-check, a passing audit, and a before/after number are how "it's done" becomes true rather than asserted.
