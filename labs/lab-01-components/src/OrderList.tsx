/**
 * Lab 01 — Componentize the legacy UI. See README.md.
 * Turn duplicated card/badge markup into typed, reusable components rendered
 * from data with STABLE keys. No `any`, no `as`.
 */
import type { Order, OrderStatus } from './orders';

export type Tone = 'info' | 'success' | 'warning' | 'neutral';

/**
 * Map an order status to a badge tone (drive presentation by data, not copy-paste):
 *   paid → success, placed → info, shipped → warning, cancelled → neutral
 */
export function toneFor(status: OrderStatus): Tone {
  // TODO: return the tone for each status.
  return 'neutral';
}

/** A single order's card: id, a status badge (with toneFor), and the total as `$<total>`. */
export function OrderCard({ order }: { order: Order }) {
  // TODO: render
  //   <article class="card">
  //     <h3>{order.id}</h3>
  //     <span class="badge badge-<tone>">{order.status}</span>
  //     <p>${order.total}</p>
  //   </article>
  return null;
}

/**
 * Render a list of OrderCards. Use a STABLE key (`order.id`) — never the array index.
 * Wrap the cards in a <main>.
 */
export function OrderList({ orders }: { orders: Order[] }) {
  // TODO: orders.map(o => <OrderCard key={o.id} order={o} />) inside a <main>.
  return null;
}
