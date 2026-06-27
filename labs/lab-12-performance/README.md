# Lab 12 — Prepare for Production

**Lesson:** 12 · **Goal:** a pure, immutable selector and a correctly-memoized hook (right dependency array).

> Baselines, lazy-loading, `next/image`/`next/font`, and Profiler/Vitals measurements are done in your running
> app (LMS section below). Here you autograde the **selector** and a `useMemo` with **correct deps**.

## What you do
In [`src/selectors.ts`](src/selectors.ts), implement:

- `selectVisibleSorted(orders, status)` — filter (`'all'` keeps everything) then sort by `total` **descending**. Pure: return a **new** array; never sort `orders` in place.
- `useVisibleSorted(orders, status)` — wrap it in `useMemo(..., [orders, status])`. The tests assert a **stable reference** while deps are unchanged and a fresh one when `status` changes (a missing dep would serve stale data).

```bash
npx vitest run labs/lab-12-performance
npm run check
```

## Definition of done
- All tests pass (sort/filter/immutability + memo reference stability); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Record the baseline (bundle/Profiler/Vitals), each optimization with a before/after number, and one case where moving work to a server component beat a client memo. Measure first, optimize second.
