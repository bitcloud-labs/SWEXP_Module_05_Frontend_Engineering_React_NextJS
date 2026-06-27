/**
 * Lab 07 — Connect to real data. See README.md.
 * Replace a blind `as` with a type GUARD that validates unknown JSON at the
 * boundary, and a data layer that rejects a bad payload BEFORE it reaches the UI.
 * No `any`, no `as`.
 */
export type OrderStatus = 'placed' | 'paid' | 'shipped';
export interface Order {
  id: string;
  status: OrderStatus;
  total: number;
}

const STATUSES: OrderStatus[] = ['placed', 'paid', 'shipped'];

/**
 * Type guard: prove an unknown value really is an Order —
 * object & non-null; string `id`; `status` one of the literals; number `total`.
 */
export function isOrder(v: unknown): v is Order {
  // TODO: validate the shape; return true only when it matches.
  return false;
}

/** Array guard built on isOrder. */
export function isOrderArray(v: unknown): v is Order[] {
  return Array.isArray(v) && v.every(isOrder);
}

/**
 * Typed data layer: fetch → validate at the boundary → return domain types.
 * Throw on a non-ok response or an invalid payload (so a bad payload never
 * reaches the UI). `fetchImpl` is injectable for tests.
 */
export async function getOrders(fetchImpl: typeof fetch = fetch): Promise<Order[]> {
  const res = await fetchImpl('https://api.forge.dev/orders');
  if (!res.ok) throw new Error(`orders: HTTP ${res.status}`);
  const json: unknown = await res.json();
  // TODO: if (!isOrderArray(json)) throw new Error('orders: invalid payload');
  //       return json;  // typed Order[] from here on
  throw new Error('not implemented');
}
