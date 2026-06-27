import { describe, it, expect } from 'vitest';
import { parseOrderParams, isActive, NAV } from '../src/routes';

describe('lab 05 — parseOrderParams', () => {
  it('accepts a non-empty id', () => {
    expect(parseOrderParams({ id: 'o-1001' })).toEqual({ id: 'o-1001' });
  });
  it('trims surrounding whitespace', () => {
    expect(parseOrderParams({ id: '  o-2  ' })).toEqual({ id: 'o-2' });
  });
  it('rejects an empty / whitespace id', () => {
    expect(parseOrderParams({ id: '' })).toBeNull();
    expect(parseOrderParams({ id: '   ' })).toBeNull();
  });
});

const dashboard = NAV.find((n) => n.href === '/')!;
const orders = NAV.find((n) => n.href === '/orders')!;
const settings = NAV.find((n) => n.href === '/settings')!;

describe('lab 05 — isActive', () => {
  it('Dashboard is active only on exactly /', () => {
    expect(isActive(dashboard, '/')).toBe(true);
    expect(isActive(dashboard, '/orders')).toBe(false);
  });
  it('a section link is active on its own path', () => {
    expect(isActive(orders, '/orders')).toBe(true);
  });
  it('a section link is active on a nested path', () => {
    expect(isActive(orders, '/orders/o-1001')).toBe(true);
  });
  it('a section link is not active on a sibling section', () => {
    expect(isActive(orders, '/settings')).toBe(false);
    expect(isActive(settings, '/orders')).toBe(false);
  });
  it('does not match a prefix that is not a path boundary', () => {
    expect(isActive(orders, '/orders-archive')).toBe(false);
  });
});
