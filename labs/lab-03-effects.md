# Lab 03 — Coordinate Browser Behavior

**Lesson:** 03 · **Goal:** fix leaking/over-running effects, add cleanup and correct deps, and extract a typed `useDebouncedValue` hook.

## Goal
Make a component that talks to the outside world stable — proper `useEffect` cleanup and dependencies — and extract reusable, testable hook logic.

## Setup
```bash
cd /tmp/swexp-fe
cat > SearchOrders.tsx <<'TSX'
'use client';
import { useEffect, useState } from 'react';
// BUGGY: leaks a resize listener and refetches on EVERY keystroke with no cleanup.
export function SearchOrders() {
  const [query, setQuery] = useState('');
  const [width, setWidth] = useState(0);
  useEffect(() => {
    window.addEventListener('resize', () => setWidth(window.innerWidth));  // BUG: never removed
  });                                                                       // BUG: no dep array → runs every render
  useEffect(() => {
    fetch(`/api/orders?q=${query}`);   // BUG: no cleanup/abort; fires per keystroke
  });                                  // BUG: no dep array
  return <input value={query} onChange={e => setQuery(e.target.value)} />;
}
TSX
cat > useDebouncedValue.ts <<'TS'
// Pure timing logic is testable without React. The hook wraps it with useState/useEffect.
export function debounceReducer<T>(current: T, incoming: T, msElapsed: number, delay: number): T {
  return msElapsed >= delay ? incoming : current;   // commit only after the delay has elapsed
}
TS
echo "Fix the effects, extract the hook, then type-check + run the logic test."
```

## Tasks
1. **Fix the resize effect:** add the listener in `useEffect`, **return a cleanup** that removes it, and use `[]` so it runs once.
2. **Fix the fetch effect:** depend on `[query]`, and **abort** the in-flight request in the cleanup (`AbortController`) so keystrokes don't pile up or race.
3. **Extract `useDebouncedValue<T>(value, delay)`** — a typed custom hook that delays committing `value`. Keep the pure timing decision (`debounceReducer`) separate so it's unit-testable.
4. **Prove the leak is gone:** describe mounting/unmounting repeatedly and confirm listeners no longer accumulate (cleanup runs).
5. **Decide "does this need an effect?"** Note one thing here that should be derived or handled in an event, not an effect.
6. **Type-check** the component/hook and **unit-test** the pure logic in Node.

## Deliverable
The corrected effects (cleanup + deps), the typed `useDebouncedValue` hook, passing Node tests of the pure timing logic, the before/after leak reasoning, and your "what didn't need an effect" note.

## Cleanup
```bash
rm -f /tmp/swexp-fe/SearchOrders.tsx /tmp/swexp-fe/useDebouncedValue.ts
```

## Check
`../solutions/lab-03-solution.md`.
