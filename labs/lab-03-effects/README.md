# Lab 03 — Coordinate Browser Behavior

**Lesson:** 03 · **Goal:** correct `useEffect` cleanup + dependencies, extracted into a typed, testable custom hook.

## What you do
In [`src/useDebouncedValue.ts`](src/useDebouncedValue.ts), implement:

- `debounceReducer(current, incoming, msElapsed, delay)` — pure: commit `incoming` once the delay has elapsed, else keep `current`.
- `useDebouncedValue<T>(value, delay)` — set a timeout on each change to commit the value, and **return a cleanup** (`clearTimeout`) so rapid changes reset the timer instead of piling up. Depend on `[value, delay]`.

```bash
npx vitest run labs/lab-03-effects
npm run check
```

The hook tests use fake timers, so they assert the cleanup actually cancels a pending commit.

## Definition of done
- All tests pass (pure decision + hook, including the cancel-on-change case); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Fix the leaking resize listener and the per-keystroke fetch (add `AbortController` + correct deps) in your app,
and note one thing that should be derived or handled in an event handler — not in an effect.
