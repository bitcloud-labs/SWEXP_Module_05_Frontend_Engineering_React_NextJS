# Lab 10 — Support Every User Context

**Lesson:** 10 · **Goal:** encapsulate responsive JS in a typed, tested hook — with the pure decision separated out.

> Mobile-first fluid CSS, container queries, and `prefers-*` media are built and verified in your running
> app/browser (LMS section below). Here you autograde the **hook** and its pure decision.

## What you do
In [`src/useMediaQuery.ts`](src/useMediaQuery.ts), implement:

- `matches(width, minWidthPx)` — pure: `width >= minWidthPx`.
- `useMediaQuery(query)` — subscribe to `window.matchMedia(query)`'s `'change'` event, initialise from the current match, and **return a cleanup** that removes the listener (re-subscribe when `query` changes).

```bash
npx vitest run labs/lab-10-responsive
npm run check
```

The hook tests install a controllable `matchMedia` stub, so they verify it updates on change **and** that the listener is removed on unmount.

## Definition of done
- All tests pass (pure decision + init/update/cleanup); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Rewrite `.grid` mobile-first and fluid (no overflow ~320px → wide), add a container query, honor `prefers-reduced-motion` and `prefers-color-scheme`, and capture the no-overflow evidence across widths.
