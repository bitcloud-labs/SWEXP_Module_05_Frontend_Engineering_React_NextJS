import { describe, it, expect } from 'vitest';
import { isOrder, isOrderArray, getOrders } from '../src/orders-data';

const valid = { id: 'o-1', status: 'paid', total: 120 };

describe('lab 07 — isOrder', () => {
  it('accepts a well-formed order', () => {
    expect(isOrder(valid)).toBe(true);
  });
  it('rejects wrong field types and bad status', () => {
    expect(isOrder({ id: 1, status: 'paid', total: 120 })).toBe(false);
    expect(isOrder({ id: 'o-1', status: 'exploded', total: 120 })).toBe(false);
    expect(isOrder({ id: 'o-1', status: 'paid', total: '120' })).toBe(false);
  });
  it('rejects non-objects and null', () => {
    expect(isOrder(null)).toBe(false);
    expect(isOrder('o-1')).toBe(false);
    expect(isOrder(undefined)).toBe(false);
  });
});

describe('lab 07 — isOrderArray', () => {
  it('accepts an array of orders', () => {
    expect(isOrderArray([valid, { id: 'o-2', status: 'placed', total: 5 }])).toBe(true);
  });
  it('rejects an array containing a bad element', () => {
    expect(isOrderArray([valid, { id: 'o-2', status: 'nope', total: 5 }])).toBe(false);
  });
});

// A tiny fake fetch so the data layer is testable without a network.
function fakeFetch(body: unknown, ok = true, status = 200): typeof fetch {
  return (async () =>
    ({ ok, status, json: async () => body }) as unknown as Response) as typeof fetch;
}

describe('lab 07 — getOrders (boundary validation)', () => {
  it('returns typed orders for a valid payload', async () => {
    const orders = await getOrders(fakeFetch([valid]));
    expect(orders).toEqual([valid]);
  });
  it('rejects an invalid payload before returning', async () => {
    await expect(getOrders(fakeFetch([{ id: 1 }]))).rejects.toThrow(/invalid payload/);
    await expect(getOrders(fakeFetch({}))).rejects.toThrow(/invalid payload/);
  });
  it('throws on a non-ok response', async () => {
    await expect(getOrders(fakeFetch(null, false, 500))).rejects.toThrow(/HTTP 500/);
  });
});
