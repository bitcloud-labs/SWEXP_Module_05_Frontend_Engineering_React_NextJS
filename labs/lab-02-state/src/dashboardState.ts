/**
 * Lab 02 — Make the interface interactive. See README.md.
 * A typed, EXHAUSTIVE reducer + a DERIVED selector. Updates are IMMUTABLE
 * (new array, new object) — never mutate `state`. No `any`, no `as`.
 */
export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'cancelled';
export interface Order {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
}

export type Filter = OrderStatus | 'all';

export interface State {
  orders: Order[];
  filter: Filter;
}

export type Action =
  | { type: 'setFilter'; filter: Filter }
  | { type: 'markPaid'; id: string }
  | { type: 'clearFilter' };

/**
 * Reduce State + Action → new State, immutably.
 * - setFilter:   set `filter` to action.filter
 * - clearFilter: set `filter` back to 'all'
 * - markPaid:    set the matching order's status to 'paid' (new array, new object)
 * The `default` branch must assign `action` to a `never` so an unhandled action
 * is a COMPILE error (exhaustiveness).
 */
export function reducer(state: State, action: Action): State {
  // TODO: switch on action.type; immutable updates only; exhaustive default.
  return state;
}

/** Derive the visible orders from state (never store the filtered list in state). */
export function visibleOrders(state: State): Order[] {
  // TODO: 'all' → every order; otherwise filter by status.
  return state.orders;
}
