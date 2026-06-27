import { test, expectTypeOf } from 'vitest';
import type { Order, OrderStatus, Filter, SubmitState } from '../src/forge';

test('OrderStatus is the exact literal union', () => {
  expectTypeOf<OrderStatus>().toEqualTypeOf<
    'placed' | 'paid' | 'shipped' | 'cancelled'
  >();
});

test('Filter is OrderStatus plus all', () => {
  expectTypeOf<Filter>().toEqualTypeOf<OrderStatus | 'all'>();
});

test('SubmitState models error WITH a message and other states WITHOUT one (illegal combos unrepresentable)', () => {
  expectTypeOf<Extract<SubmitState, { status: 'error' }>>().toEqualTypeOf<{
    status: 'error';
    message: string;
  }>();
  expectTypeOf<Extract<SubmitState, { status: 'submitting' }>>().toEqualTypeOf<{
    status: 'submitting';
  }>();
});

test('Order has the expected shape', () => {
  expectTypeOf<Order>().toEqualTypeOf<{
    id: string;
    customer: string;
    status: OrderStatus;
    total: number;
  }>();
});
