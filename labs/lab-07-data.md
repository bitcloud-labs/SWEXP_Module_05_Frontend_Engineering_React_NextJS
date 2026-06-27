# Lab 07 — Connect to Real Data

**Lesson:** 07 · **Goal:** build a typed data layer that validates responses with a type guard at the boundary; reject a bad payload.

## Goal
Replace blind `as` with a validated, typed data layer, and prove a malformed payload is rejected before it reaches the UI.

## Setup
```bash
cd /tmp/swexp-fe
cat > orders-data.ts <<'TS'
export type OrderStatus = 'placed' | 'paid' | 'shipped';
export interface Order { id: string; status: OrderStatus; total: number; }

// UNSAFE legacy: trusts the payload.
export function parseUnsafe(json: unknown): Order { return json as Order; }

// TODO: a type guard that VALIDATES unknown JSON is an Order, and an array guard.
export function isOrder(v: unknown): v is Order {
  return false; // implement: object, non-null, string id, valid status, number total
}
export function isOrderArray(v: unknown): v is Order[] {
  return Array.isArray(v) && v.every(isOrder);
}

// the typed data layer: fetch → validate at the boundary → return domain types
export async function getOrders(fetchImpl: typeof fetch = fetch): Promise<Order[]> {
  const res = await fetchImpl('https://api.forge.dev/orders', { /* next: { revalidate: 60 } */ });
  if (!res.ok) throw new Error(`orders: HTTP ${res.status}`);
  const json: unknown = await res.json();
  if (!isOrderArray(json)) throw new Error('orders: invalid payload');
  return json;   // typed Order[] from here on
}
TS
echo "Implement the guards, type-check, and unit-test the validation in Node."
```

## Tasks
1. **Implement `isOrder`** to actually check the shape: object & non-null; string `id`; `status` one of the literals; number `total`. The `v is Order` predicate makes it narrow.
2. **Use it in the data layer** (`getOrders`) so a bad payload throws *before* returning — no blind `as`.
3. **Render from a server component** with a `<Suspense>` loading fallback and an error boundary for the failure case (in the app).
4. **Prove rejection.** Feed an error-shaped/`{}` payload through `getOrders` (inject a fake `fetch`) and confirm it throws; feed a valid payload and confirm typed data returns. (`as` would have passed the bad one through.)
5. **Caching note:** state the cache choice for this fetch and why.

## Deliverable
The implemented guards + typed data layer; passing Node tests (valid passes, malformed rejected); the server-rendered view with loading/error states; and your caching rationale.

## Cleanup
```bash
rm -f /tmp/swexp-fe/orders-data.ts
```

## Check
`../solutions/lab-07-solution.md`.
