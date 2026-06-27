# Lab 07 — Connect to Real Data

**Lesson:** 07 · **Goal:** a typed data layer that validates responses with a type guard at the boundary — a bad payload is rejected before it reaches the UI.

## What you do
In [`src/orders-data.ts`](src/orders-data.ts), implement:

- `isOrder(v)` — a `v is Order` guard: object & non-null; string `id`; `status` one of `'placed' | 'paid' | 'shipped'`; number `total`.
- `getOrders(fetchImpl?)` — fetch → on non-ok response throw; parse `unknown` JSON; if `!isOrderArray(json)` throw `'orders: invalid payload'`; otherwise return the now-typed `Order[]`. No blind `as`.

```bash
npx vitest run labs/lab-07-data
npm run check
```

The tests inject a fake `fetch`, so a malformed payload (`[{ id: 1 }]`, `{}`) must throw — proving validation happens at the boundary (`as` would have let it through).

## Definition of done
- All tests pass (guard cases + valid/invalid/non-ok fetch); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Render this data from a server component with a `<Suspense>` fallback and an error boundary, and state your caching choice (e.g. `next: { revalidate }`) and why.
