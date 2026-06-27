# Lesson 12 — Prepare for Production

> **Role:** Frontend Engineer · **Competency:** Performance · **Track:** PERF · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      PERF-6001
TITLE:       Forge is slow to load and janky; get it production-ready
PRIORITY:    P1
TYPE:        Performance / Quality
DESCRIPTION: The bundle is bloated, images are unoptimized, lists re-render
             needlessly, and Core Web Vitals are poor. Profile first, then apply
             the right optimizations — code splitting, image/font optimization,
             targeted memoization — and verify each with a measurement.

ACCEPTANCE CRITERIA:
  - Performance is measured before optimizing (profile, bundle analysis, Vitals)
  - Code splitting / lazy loading applied where it helps the critical path
  - Images and fonts optimized; layout shift minimized
  - Memoization applied only where profiling shows it helps (and is correct)
```

## 🏢 Business Context

Performance is a feature: slow, janky products lose users and rank worse. But performance work is where engineers most often guess and "optimize" the wrong thing. The discipline — straight from Module 03 — is **measure first, optimize second, verify with a measurement.** Next.js gives you strong defaults (server rendering, automatic code splitting, image/font optimization); your job is to use them, profile what's left, and fix the actual bottleneck.

## 🎯 Learning Objectives

- Measure performance before optimizing (profiler, bundle analysis, Core Web Vitals)
- Apply code splitting and lazy loading where it helps the critical path
- Optimize images and fonts; minimize layout shift (CLS)
- Apply memoization correctly and only where profiling justifies it

## 📚 Technical Deep Dive

**Measure first.** Establish a baseline before touching code: the React Profiler (which components render and why), bundle analysis (what's big), and Core Web Vitals — **LCP** (largest contentful paint), **CLS** (layout shift), **INP** (interaction responsiveness). Every optimization needs a before/after number; no measurement, no claim (Module 03's golden rule).

**The server boundary is your biggest lever.** Server components ship no JS (Lesson 6) — moving work to the server shrinks the bundle more than most micro-optimizations. Revisit the boundary before reaching for memoization.

**Code splitting / lazy loading.** Split large client components off the critical path:

```tsx
const Chart = dynamic(() => import('./HeavyChart'), { loading: () => <Skeleton /> });
```
Load the heavy thing when it's needed, not on first paint.

**Images and fonts.** Use `next/image` (sizing, lazy loading, modern formats, prevents layout shift) and `next/font` (self-hosted, no layout shift, no extra round-trip). Unoptimized images and font swap are common LCP/CLS culprits.

**Memoization — last, and measured.** `React.memo`, `useMemo`, and `useCallback` skip work when inputs are unchanged, but they have a cost and are easy to get wrong (a wrong dependency caches stale values). Apply them where the **profiler** shows a real re-render problem, and verify they're correct:

```tsx
const visible = useMemo(() => orders.filter(o => o.status === filter), [orders, filter]);
```
Don't wrap everything "to be safe" — that adds overhead and bugs without measured benefit.

**The React 19 / Compiler note.** Newer React can auto-memoize, reducing manual `useMemo`/`useCallback`. Either way the principle holds: optimize based on measurement, not vibes.

### Common gotchas
- Optimizing without measuring (fixing the wrong thing).
- `useMemo`/`useCallback` everywhere — overhead and stale-value bugs with no measured win.
- Plain `<img>` and webfonts causing LCP/CLS regressions instead of `next/image`/`next/font`.
- Reaching for memoization when moving work to a server component was the real fix.

## 🧪 Hands-on Labs

Work through **`labs/lab-12-performance.md`**. You'll profile a slow Forge view, lazy-load a heavy client component, swap to `next/image`/`next/font`, and add a *correct, measured* `useMemo` for an expensive derived list — proving the memo's correctness and its dependency array. The memoized selector's pure logic is unit-tested in Node and the components type-check against real React types.

## 🔍 Engineering Investigation

Record a baseline (bundle size of the route, a profiler trace of the slow interaction, the Vitals). Apply one optimization at a time and re-measure each. For the memoization, show the before/after render count and verify the dependency array is correct (a wrong dep would cache stale data). Attribute each win to the change that caused it.

## 🤖 AI Engineering Exercise

Ask an AI to "make this faster." **Verify** it measured (or asks you to) rather than blanket-memoizing, and that any `useMemo`/`useCallback` has correct dependencies. **Log** where it optimized without evidence or introduced a stale-memo bug, and your fix.

## 📝 Assignment

Submit: baseline measurements, each optimization with a before/after number, the lazy-loaded component, image/font optimization, and a correct measured `useMemo` (with passing Node tests of its logic and a note on its dependency array).

## 🚀 Stretch Goal

Add bundle analysis to the build and set a budget (fail CI if a route exceeds it). Explain how a performance budget keeps regressions out, like a type-check keeps type errors out.

## ✅ Definition of Done

- [ ] Baseline measured before optimizing
- [ ] Code splitting/lazy loading applied where it helps the critical path
- [ ] Images/fonts optimized; layout shift minimized
- [ ] Memoization applied only where measured, and correct
- [ ] Each win backed by a before/after measurement; logic unit-tested

## 🪞 Reflection

Where were you tempted to optimize without measuring? When did moving work to the server beat a client-side micro-optimization?
