# Lab 12 — Prepare for Production

**Lesson:** 12 · **Goal:** measure first, then lazy-load a heavy component, optimize images/fonts, and add a *correct, measured* `useMemo`.

## Goal
Apply performance work the disciplined way — baseline, one change at a time, verify — and prove a memoized selector is correct.

## Setup
```bash
cd /tmp/swexp-fe
cat > selectors.ts <<'TS'
import type { Order } from './orders.js';   // { id, status, total }
// Expensive-ish derived list; memoize ONLY if profiling shows it re-running needlessly.
export function selectVisibleSorted(orders: Order[], status: string | 'all'): Order[] {
  const filtered = status === 'all' ? orders : orders.filter(o => o.status === status);
  return [...filtered].sort((a, b) => b.total - a.total);   // pure: new array, original untouched
}
TS
echo "Profile first; then memoize with the CORRECT dependency array; type-check + test the selector."
```

## Tasks
1. **Baseline first.** Record the route's bundle size, a React Profiler trace of the slow interaction, and Core Web Vitals (LCP/CLS/INP). No measurement, no optimization.
2. **Lazy-load** a heavy client component off the critical path with `dynamic(() => import('./HeavyChart'), { loading: () => <Skeleton/> })`. Re-measure.
3. **Images/fonts:** swap `<img>` → `next/image` and webfont → `next/font`; confirm LCP/CLS improve.
4. **Memoize correctly, measured.** Wrap `selectVisibleSorted` in `useMemo(..., [orders, status])`. Verify the **dependency array is correct** (a wrong/omitted dep caches stale data) and show the before/after render count. Don't memoize anything the profiler doesn't flag.
5. **Server boundary check.** Note one case where moving work to a server component beat a client memo.
6. **Type-check** and **unit-test** the pure selector in Node (correct result + originals untouched).

## Deliverable
Baseline measurements; each optimization with a before/after number; the lazy-loaded component; image/font optimization; the correct measured `useMemo` (with a note on its dependency array); and passing Node tests of the selector.

## Cleanup
```bash
rm -f /tmp/swexp-fe/selectors.ts
```

## Check
`../solutions/lab-12-solution.md`.
