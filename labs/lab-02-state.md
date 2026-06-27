# Lab 02 — Make the Interface Interactive

**Lesson:** 02 · **Goal:** add controlled state and a typed, exhaustive reducer; prove immutability matters and the reducer is exhaustive.

## Goal
Make the dashboard filterable and editable with `useState`/`useReducer`, keeping UI = f(state) and updates immutable.

## Setup
```bash
cd /tmp/swexp-fe
cat > dashboardState.ts <<'TS'
import type { Order, OrderStatus } from './orders.js';

export type Filter = OrderStatus | 'all';
export interface State { orders: Order[]; filter: Filter; }
export type Action =
  | { type: 'setFilter'; filter: Filter }
  | { type: 'markPaid'; id: string }
  | { type: 'clearFilter' };

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setFilter':   return { ...state, filter: action.filter };
    case 'clearFilter': return { ...state, filter: 'all' };
    case 'markPaid':
      return { ...state, orders: state.orders.map(o => o.id === action.id ? { ...o, status: 'paid' } : o) };
    default: { const _exhaustive: never = action; return state; }   // exhaustiveness
  }
}
export const visibleOrders = (s: State): Order[] =>
  s.filter === 'all' ? s.orders : s.orders.filter(o => o.status === s.filter);   // derived, not stored
TS
echo "Wire reducer into a component with useReducer; then type-check + run the logic tests."
```

## Tasks
1. **Controlled filter input.** A `<select>`/buttons whose value comes from state and whose change dispatches `setFilter`.
2. **Reducer for edits.** `markPaid` updates the order **immutably** (new array, new object). Wire it with `useReducer` in the component.
3. **Derive the visible list.** Use `visibleOrders(state)` during render — never store the filtered list in state.
4. **Prove immutability matters.** Temporarily mutate (`state.orders.push(...)` / `o.status = 'paid'`) and note the UI doesn't update; revert to the immutable version.
5. **Prove exhaustiveness.** Add an unhandled action type and record the `never` error (`TS2322`).
6. **Unit-test the logic** in Node (the reducer + `visibleOrders` are pure).

## Deliverable
The component using `useReducer`; passing Node tests of the reducer/`visibleOrders`; the note + evidence that mutation fails to update while immutable works; and the `never` exhaustiveness error from an unhandled action.

## Cleanup
```bash
rm -f /tmp/swexp-fe/dashboardState.ts
```

## Check
`../solutions/lab-02-solution.md`.
