# Lesson 13 — Ship the Project Forge Frontend

> **Role:** Frontend Engineer · **Competency:** Frontend Release · **Track:** CAP · **Est. time:** 14–18 hours

---

## 🎫 Engineering Ticket

```
EPIC:        FORGE-9300
TITLE:       Ship the production Project Forge frontend
PRIORITY:    P1 — module capstone
TYPE:        Epic (integrative)
DESCRIPTION: You are the engineer responsible for shipping Forge's frontend to
             production. Integrate everything: a componentized, typed UI; sound
             state architecture; the App Router with the right server/client
             boundary; a real typed data layer with validated boundaries; a design
             system; production forms; responsive, accessible, and performant
             delivery. Ship a coherent product and a release report that proves
             each quality bar with evidence.

ACCEPTANCE CRITERIA: (full mapping in assignments/capstone-brief.md)
  - The app is built from typed, single-responsibility components + a design system
  - State is architected correctly (local/colocated, Context for global, no needless globals)
  - Routing uses the App Router; the server/client boundary is drawn deliberately
  - Data is fetched server-side via a typed layer, validated at the boundary
  - Forms validate against a schema with accessible, typed errors and modeled states
  - The product is responsive, accessible (keyboard + AT), and performance-measured
  - The whole app type-checks under strict TypeScript; a release report proves each bar
```

## 🏢 Business Context

This is the job: take a real product from "works on my machine" to "shipped, accessible, fast, and maintainable by a team." Shipping a frontend is an exercise in integration and judgment — every decision (where state lives, where the server/client boundary sits, what to memoize, how to model a form) interacts with the others, and quality bars like accessibility and performance can't be bolted on at the end. Any one technique is straightforward; composing them into a release you'd put your name on is the skill.

## 🎯 Learning Objectives

Integrate every module competency into a shippable product: typed component architecture and a design system; sound state architecture; the App Router with a deliberate server/client boundary; a typed, validated data layer; production forms; and responsive, accessible, performance-measured delivery — all under strict TypeScript and evidence-based documentation.

## 📚 Technical Deep Dive

No new concepts — the capstone tests **integration, architecture, and judgment.** The full specification, the product scope, the recommended build order, and the acceptance-criteria → rubric mapping live in **`assignments/capstone-brief.md`**; read it first and trace each criterion to the evidence you'll produce.

A sound build order (detailed in the brief):

1. **Shell & design system** — App Router structure, root/nested layouts, tokens + primitives (Lessons 5, 8).
2. **Components & state** — build the screens from typed components with correct state architecture (Lessons 1–4).
3. **Rendering boundary & data** — server components by default, client leaves where needed, a typed validated data layer (Lessons 6, 7).
4. **Forms** — production forms with schema validation, typed errors, modeled submission states (Lesson 9).
5. **Responsive & accessible** — mobile-first fluid layouts, keyboard/AT support, focus management (Lessons 10, 11).
6. **Performance & release** — measure, optimize the real bottlenecks, verify; assemble the release report (Lesson 12).

## 🧪 Hands-on Labs

The capstone *is* the lab. The screens and scenarios reuse the earlier lab generators (the legacy markup, the data payloads, the forms), so you're shipping a real product rather than a toy, and the evidence is reproducible.

## 🔍 Engineering Investigation

Investigation is the deliverable. The release report must show, with evidence: the component/state architecture and why; the server/client boundary decisions; the data layer with boundary validation (a bad payload rejected); the form states; an accessibility pass (keyboard + automated audit, before/after); and performance measurements (baseline → optimization → verified result). End with a "production-readiness" summary: what each quality bar guarantees and how you verified it.

## 🤖 AI Engineering Exercise

Use AI throughout as a professional would — to draft a component, a hook, a data function, a form schema — **but every use follows draft → verify (type-check + render/test + measure) → log.** Maintain an AI-usage log. The recurring failures to catch: over-using `'use client'`, trusting a data payload, boolean-soup form state, inaccessible `<div>` buttons, and unmeasured "optimizations." The compiler, the audit, and the measurement are the arbiters.

## 📝 Assignment

Ship the Forge frontend per `assignments/capstone-brief.md`, using `assignments/capstone-submission-template.md`. Your submission is the working, strict-typed app plus a **release report** that proves each quality bar with evidence, and the engineering notebook (including the AI-usage log).

## 🚀 Stretch Goal

Go beyond the brief in one production-grade way a real team would value — e.g. add an e2e test for a critical flow, a CI gate (type-check + lint + a11y + bundle budget), error monitoring, or an optimistic mutation — and justify it with evidence.

## ✅ Definition of Done

- [ ] App built from typed components + a design system
- [ ] State architected correctly (local vs global justified)
- [ ] App Router with a deliberate server/client boundary
- [ ] Typed data layer with boundary validation (bad payload rejected, shown)
- [ ] Production forms: schema validation, typed accessible errors, modeled states
- [ ] Responsive, accessible (keyboard + audit), and performance-measured
- [ ] Whole app type-checks under strict TS; release report + notebook + AI log complete

## 🪞 Reflection

Which integration decision had the widest blast radius across the app? Where did a quality bar (a11y, performance) force a change you'd have skipped under time pressure — and why was building it in cheaper than bolting it on?
