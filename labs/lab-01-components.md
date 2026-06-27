# Lab 01 — Componentize the Legacy UI

**Lesson:** 01 · **Goal:** decompose duplicated markup into typed, reusable components rendered from data with stable keys.

## Goal
Turn one block of copy-pasted dashboard markup into `Badge`, `OrderCard`, and `OrderList` components with typed props, and prove the contracts hold.

## Setup
```bash
cd /tmp/swexp-fe   # the sandbox from lab-00 (re-create it if needed)
cat > orders.ts <<'TS'
export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'cancelled';
export interface Order { id: string; customer: string; status: OrderStatus; total: number; }
export const ORDERS: Order[] = [
  { id: 'o-1001', customer: 'Ada',  status: 'paid',     total: 120 },
  { id: 'o-1002', customer: 'Lin',  status: 'placed',   total: 80 },
  { id: 'o-1003', customer: 'Sam',  status: 'shipped',  total: 240 },
];
TS
cat > Dashboard.tsx <<'TSX'
import { ORDERS } from './orders.js';
// LEGACY: one block, duplicated card/badge markup, no components.
export function Dashboard() {
  return (
    <main>
      <article className="card"><h3>o-1001</h3><span className="badge badge-paid">paid</span><p>$120</p></article>
      <article className="card"><h3>o-1002</h3><span className="badge badge-placed">placed</span><p>$80</p></article>
      <article className="card"><h3>o-1003</h3><span className="badge badge-shipped">shipped</span><p>$240</p></article>
    </main>
  );
}
TSX
echo "Now build typed components, then: tsc --noEmit"
```

## Tasks
1. **Define typed components.** Create a `Badge` (typed `tone` literal union), an `OrderCard` (`{ order: Order }`), and an `OrderList` (`{ orders: Order[] }`) that maps orders to cards.
2. **Render from data with keys.** `OrderList` does `orders.map(o => <OrderCard key={o.id} order={o} />)` — a **stable** key (`o.id`), never the array index.
3. **Drive presentation by props.** Map `order.status` to a badge tone via a small helper; no duplicated markup.
4. **Prove the contracts.** Confirm `tsc --noEmit` is clean, then (a) pass an invalid `tone`/`status` and record the `TS2322`, and (b) omit a required prop and record the error. Re-comment after.
5. **Count the win.** Note how many places a "change the card layout" edit now touches (one) versus the legacy block (every card).

## Deliverable
The typed components; the data-driven `OrderList` with stable keys; the clean type-check; the wrong-prop and missing-prop compile errors; and the before/after "edit touches N places" count.

## Cleanup
```bash
rm -f /tmp/swexp-fe/Dashboard.tsx /tmp/swexp-fe/orders.ts
```

## Check
`../solutions/lab-01-solution.md`.
