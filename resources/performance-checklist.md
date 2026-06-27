# Performance Checklist

## Measure first (always)
Baseline before any change: route **bundle size**, a **React Profiler** trace of the slow interaction, and **Core Web Vitals** — LCP (largest paint), CLS (layout shift), INP (interaction latency). No measurement, no optimization (Module 03's rule).

## Biggest lever: the server boundary
Server components ship no JS (Lesson 6). Moving work to the server shrinks the bundle more than most micro-optimizations — revisit the boundary before memoizing.

## Code splitting / lazy loading
```tsx
const Chart = dynamic(() => import('./HeavyChart'), { loading: () => <Skeleton /> });
```
Load heavy, off-critical-path client components on demand.

## Images & fonts
- `next/image` — sizing, lazy loading, modern formats, no layout shift.
- `next/font` — self-hosted, no swap, no extra round-trip.
Common LCP/CLS wins.

## Memoization — last, and measured
```tsx
const visible = useMemo(() => selectVisibleSorted(orders, status), [orders, status]);
```
`React.memo`/`useMemo`/`useCallback` skip work when inputs are unchanged — but cost overhead and are easy to get wrong (a bad dep caches stale data). Apply only where the **profiler** shows a real re-render problem, and verify the dependency array. (React's newer auto-memoization reduces manual use; the measure-first principle stays.)

## Set a budget
Add bundle analysis and a per-route budget that fails CI on regression — like a type-check keeps type errors out.

## Common failures
- Optimizing without measuring.
- `useMemo`/`useCallback` everywhere (overhead + stale-value bugs).
- Plain `<img>`/webfonts hurting LCP/CLS.
- Memoizing when moving to the server was the real fix.
