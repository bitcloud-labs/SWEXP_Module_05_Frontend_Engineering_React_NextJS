import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import {
  visibleSorted,
  isOrder,
  parseOrders,
  submitReducer,
  toneFor,
  StatusBadge,
  type Order,
  type SubmitState,
} from '../src/forge';

const orders: Order[] = [
  { id: 'o-1', customer: 'Ada', status: 'placed', total: 80 },
  { id: 'o-2', customer: 'Lin', status: 'paid', total: 240 },
  { id: 'o-3', customer: 'Sam', status: 'paid', total: 50 },
];

describe('capstone — visibleSorted (derived, immutable)', () => {
  it('filters then sorts by total descending', () => {
    expect(visibleSorted(orders, 'paid').map((o) => o.id)).toEqual(['o-2', 'o-3']);
    expect(visibleSorted(orders, 'all').map((o) => o.id)).toEqual(['o-2', 'o-1', 'o-3']);
  });
  it('does not mutate the input', () => {
    const before = orders.map((o) => o.id);
    visibleSorted(orders, 'all');
    expect(orders.map((o) => o.id)).toEqual(before);
  });
});

describe('capstone — boundary guard', () => {
  const good = { id: 'o-9', customer: 'Kai', status: 'paid', total: 10 };
  it('isOrder accepts a valid order and rejects bad ones', () => {
    expect(isOrder(good)).toBe(true);
    expect(isOrder({ ...good, status: 'exploded' })).toBe(false);
    expect(isOrder({ ...good, total: '10' })).toBe(false);
    expect(isOrder(null)).toBe(false);
  });
  it('parseOrders keeps only valid orders', () => {
    expect(parseOrders([good, { id: 1 }, { nope: true }])).toEqual([good]);
    expect(parseOrders('not an array')).toEqual([]);
  });
});

describe('capstone — submitReducer', () => {
  it('runs the state machine', () => {
    const idle: SubmitState = { status: 'idle' };
    expect(submitReducer(idle, { type: 'submit' })).toEqual({ status: 'submitting' });
    expect(submitReducer({ status: 'submitting' }, { type: 'fail', message: 'x' })).toEqual({
      status: 'error',
      message: 'x',
    });
    expect(submitReducer({ status: 'error', message: 'x' }, { type: 'reset' })).toEqual(idle);
  });
});

describe('capstone — presentation', () => {
  it('toneFor maps status to tone', () => {
    expect(toneFor('paid')).toBe('success');
    expect(toneFor('cancelled')).toBe('neutral');
  });
  it('StatusBadge renders the toned badge', () => {
    render(<StatusBadge status="shipped" />);
    expect(screen.getByText('shipped')).toHaveClass('badge', 'badge-warning');
  });
});
