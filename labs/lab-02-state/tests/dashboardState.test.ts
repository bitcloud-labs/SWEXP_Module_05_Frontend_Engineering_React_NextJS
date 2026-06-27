import { describe, it, expect } from 'vitest';
import { reducer, visibleOrders, type State, type Order } from '../src/dashboardState';

const orders: Order[] = [
  { id: 'o-1', customer: 'Ada', status: 'placed', total: 80 },
  { id: 'o-2', customer: 'Lin', status: 'paid', total: 120 },
  { id: 'o-3', customer: 'Sam', status: 'shipped', total: 240 },
];
const base: State = { orders, filter: 'all' };

describe('lab 02 — reducer', () => {
  it('setFilter sets the filter', () => {
    expect(reducer(base, { type: 'setFilter', filter: 'paid' }).filter).toBe('paid');
  });

  it('clearFilter resets the filter to all', () => {
    expect(reducer({ ...base, filter: 'shipped' }, { type: 'clearFilter' }).filter).toBe('all');
  });

  it('markPaid sets the matching order to paid', () => {
    const next = reducer(base, { type: 'markPaid', id: 'o-1' });
    expect(next.orders.find((o) => o.id === 'o-1')?.status).toBe('paid');
  });

  it('markPaid is immutable — does not touch the previous state or its objects', () => {
    const next = reducer(base, { type: 'markPaid', id: 'o-1' });
    expect(base.orders[0]!.status).toBe('placed'); // original untouched
    expect(next.orders).not.toBe(base.orders); // new array
    expect(next.orders[0]).not.toBe(base.orders[0]); // new object for the changed order
  });
});

describe('lab 02 — visibleOrders (derived)', () => {
  it('returns all orders when filter is all', () => {
    expect(visibleOrders(base)).toHaveLength(3);
  });
  it('filters by status', () => {
    const v = visibleOrders({ orders, filter: 'paid' });
    expect(v).toHaveLength(1);
    expect(v[0]!.id).toBe('o-2');
  });
});
