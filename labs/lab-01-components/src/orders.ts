/** Shared order domain for lab 01 (given — do not edit). */
export type OrderStatus = 'placed' | 'paid' | 'shipped' | 'cancelled';

export interface Order {
  id: string;
  customer: string;
  status: OrderStatus;
  total: number;
}

export const ORDERS: Order[] = [
  { id: 'o-1001', customer: 'Ada', status: 'paid', total: 120 },
  { id: 'o-1002', customer: 'Lin', status: 'placed', total: 80 },
  { id: 'o-1003', customer: 'Sam', status: 'shipped', total: 240 },
];
