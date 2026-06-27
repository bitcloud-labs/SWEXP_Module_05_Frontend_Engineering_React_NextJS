/**
 * Capstone FORGE-9300 — ship the Forge frontend (integrated, testable core).
 * No new concepts: assemble the module — typed components, a derived selector, a
 * boundary data guard, and a discriminated-union form state — into one strict file.
 * No `any`, no `as`, no `@ts-ignore`. See README.md.
 */

// ── Domain (lab 01/02) ──────────────────────────────────────────────────────
export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'cancelled';
export interface Order {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
}
export type Filter = OrderStatus | 'all';

// ── Derived selector (lab 02/12): filter + sort by total desc, immutable ─────
export function visibleSorted(orders: Order[], filter: Filter): Order[] {
  // TODO: filter ('all' → all) then return a NEW array sorted by total descending.
  return orders;
}

// ── Boundary data guard (lab 07): validate unknown JSON ──────────────────────
const STATUSES: OrderStatus[] = ['placed', 'paid', 'shipped', 'cancelled'];

export function isOrder(v: unknown): v is Order {
  // TODO: object & non-null; string id; string customer; status one of STATUSES; number total.
  return false;
}

/** Parse an array of unknown payloads, keeping only the valid Orders (no `as`). */
export function parseOrders(json: unknown): Order[] {
  // TODO: if !Array.isArray(json) return []; else return json.filter(isOrder).
  return [];
}

// ── Form submission state machine (lab 09): discriminated union ──────────────
export type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'error'; message: string };
export type SubmitAction =
  | { type: 'submit' }
  | { type: 'succeed' }
  | { type: 'fail'; message: string }
  | { type: 'reset' };

export function submitReducer(state: SubmitState, action: SubmitAction): SubmitState {
  // TODO: submit→submitting, succeed→success, fail→{error,message}, reset→idle; exhaustive `never` default.
  return state;
}

// ── Typed presentational component (lab 00/01/08) ────────────────────────────
export type Tone = 'info' | 'success' | 'warning' | 'neutral';

export function toneFor(status: OrderStatus): Tone {
  // TODO: paid→success, placed→info, shipped→warning, cancelled→neutral.
  return 'neutral';
}

/** A status badge: <span class="badge badge-<tone>">{status}</span> via toneFor. */
export function StatusBadge({ status }: { status: OrderStatus }) {
  // TODO: render the span with the toneFor(status) class and the status text.
  return null;
}
