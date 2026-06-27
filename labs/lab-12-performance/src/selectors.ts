/**
 * Lab 12 — Prepare for production. See README.md.
 * A pure, immutable selector + a correctly-memoized hook around it. Memoize ONLY
 * what profiling flags, and with the CORRECT dependency array. No `any`, no `as`.
 */
import { useMemo } from 'react';

export type OrderStatus = 'placed' | 'paid' | 'shipped';
export interface Order {
  id: string;
  status: OrderStatus;
  total: number;
}

/**
 * Filter by status ('all' → keep everything) then sort by total DESCENDING.
 * PURE: return a NEW array; never mutate the input (no in-place sort on `orders`).
 */
export function selectVisibleSorted(orders: Order[], status: OrderStatus | 'all'): Order[] {
  // TODO: const filtered = status === 'all' ? orders : orders.filter(o => o.status === status);
  //       return [...filtered].sort((a, b) => b.total - a.total);
  return orders;
}

/**
 * Memoized wrapper: recompute only when `orders` or `status` change (the CORRECT
 * dependency array — a missing dep would serve stale data).
 */
export function useVisibleSorted(orders: Order[], status: OrderStatus | 'all'): Order[] {
  // TODO: return useMemo(() => selectVisibleSorted(orders, status), [orders, status]);
  return selectVisibleSorted(orders, status);
}
