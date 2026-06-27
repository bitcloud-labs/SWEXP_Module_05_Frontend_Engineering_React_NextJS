# Lab 01 — Componentize the Legacy UI

**Lesson:** 01 · **Goal:** decompose duplicated markup into typed, reusable components rendered from data with stable keys.

## What you do
In [`src/OrderList.tsx`](src/OrderList.tsx), implement:

- `toneFor(status)` — map `OrderStatus` to a badge tone (`paid→success`, `placed→info`, `shipped→warning`, `cancelled→neutral`).
- `OrderCard({ order })` — one card: `<h3>{id}</h3>`, a status `<span class="badge badge-<tone>">{status}</span>` (via `toneFor`), and `<p>${total}</p>`, inside an `<article class="card">`.
- `OrderList({ orders })` — `orders.map(o => <OrderCard key={o.id} order={o} />)` inside a `<main>`. Use the **stable** `o.id` key, never the array index.

```bash
npx vitest run labs/lab-01-components
npm run check
```

## Definition of done
- All tests pass; `npm run check` clean; presentation driven by data (no duplicated markup). Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Record the wrong-prop / missing-prop compile errors, and the "edit touches N places" before/after count (one component vs. every copy-pasted card).
