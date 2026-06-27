import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { selectVisibleSorted, useVisibleSorted, type Order } from '../src/selectors';

const orders: Order[] = [
  { id: 'o-1', status: 'placed', total: 80 },
  { id: 'o-2', status: 'paid', total: 240 },
  { id: 'o-3', status: 'shipped', total: 120 },
  { id: 'o-4', status: 'paid', total: 50 },
];

describe('lab 12 — selectVisibleSorted (pure)', () => {
  it('sorts by total descending', () => {
    expect(selectVisibleSorted(orders, 'all').map((o) => o.id)).toEqual(['o-2', 'o-3', 'o-1', 'o-4']);
  });
  it('filters by status then sorts', () => {
    expect(selectVisibleSorted(orders, 'paid').map((o) => o.id)).toEqual(['o-2', 'o-4']);
  });
  it('does not mutate the input array (immutable)', () => {
    const snapshot = orders.map((o) => o.id);
    selectVisibleSorted(orders, 'all');
    expect(orders.map((o) => o.id)).toEqual(snapshot);
  });
});

describe('lab 12 — useVisibleSorted (memoized, correct deps)', () => {
  it('returns the correct result', () => {
    const { result } = renderHook(() => useVisibleSorted(orders, 'paid'));
    expect(result.current.map((o) => o.id)).toEqual(['o-2', 'o-4']);
  });

  it('returns a stable reference while deps are unchanged, and a fresh one when they change', () => {
    const { result, rerender } = renderHook(
      ({ s }) => useVisibleSorted(orders, s),
      { initialProps: { s: 'all' as Order['status'] | 'all' } },
    );
    const first = result.current;
    rerender({ s: 'all' });
    expect(result.current).toBe(first); // memoized: same deps → same reference
    rerender({ s: 'paid' });
    expect(result.current).not.toBe(first); // dep changed → recomputed
    expect(result.current.map((o) => o.id)).toEqual(['o-2', 'o-4']);
  });
});
