# Data Fetching Guide

## Fetch on the server by default
Server components `await` data directly — no client round-trip, no loading flash for the initial render.
```tsx
async function getOrders(): Promise<Order[]> {
  const res = await fetch('https://api.forge.dev/orders', { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`orders: HTTP ${res.status}`);
  const json: unknown = await res.json();
  if (!isOrderArray(json)) throw new Error('orders: invalid payload');   // validate, don't trust
  return json;
}
```

## Validate at the boundary (no blind `as`)
JSON is `unknown` until proven. Use a type guard (Module 04), not `as Order[]`:
```ts
function isOrder(v: unknown): v is Order {
  return typeof v === 'object' && v !== null
    && typeof (v as any).id === 'string' && typeof (v as any).total === 'number';
}
```

## Model every state
Loading (`loading.tsx` / `<Suspense>`), error (`error.tsx` / boundary), empty, success. Don't ship only the happy path.
```tsx
<Suspense fallback={<OrdersSkeleton />}><OrdersList /></Suspense>
```

## Caching is a choice
- `{ next: { revalidate: 60 } }` — time-based.
- `{ cache: 'no-store' }` — always fresh.
- tag-based: `revalidateTag('orders')`.
Decide per request by how fresh the data must be.

## Mutations + revalidation
```tsx
'use server';
export async function markPaid(id: string) {
  await db.orders.update(id, { status: 'paid' });
  revalidatePath('/orders');     // keep UI consistent with the new truth
}
```

## A typed data layer
Keep fetching/validation in `lib/orders.ts` returning domain types; components consume typed data, never raw responses.

## Gotchas
- `await res.json() as Order[]` — the unchecked-assertion bug.
- Forgetting loading/empty/error states; mutating without revalidating (stale UI).
- Client-side waterfalls the server could avoid.
