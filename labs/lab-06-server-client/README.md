# Lab 06 — Choose the Rendering Boundary

**Lesson:** 06 · **Goal:** data work on the server; push `'use client'` down to just the interactive leaf.

> The server page is `async` and reads data directly — that's investigated in your running app.
> Here you autograde the **decision** (where each concern renders) and the **client leaf** itself.

## What you do
- In [`src/boundary.ts`](src/boundary.ts), implement `renderLocation(concern)` — a concern that needs interactivity / browser APIs must be `'client'`; everything else is `'server'`. (Interactivity wins when both are true: a client leaf that receives data as props.)
- In [`src/StatusFilter.tsx`](src/StatusFilter.tsx), implement `toStatus(raw)` (narrow a raw `<select>` string to a `Status`, no `as`) and the controlled `StatusFilter` (`value` from props, change narrows and calls `onChange`, one `<option>` per status, `aria-label="Filter by status"`).

```bash
npx vitest run labs/lab-06-server-client
npm run check
```

## Definition of done
- All tests pass (decision table + guard + controlled leaf); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Split your over-client-ified page into a server page + this client leaf, fill in the server-vs-client decision
table for each piece, and note what left the client bundle (and why `useState` in a server component is wrong).
