import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { toneFor, OrderCard, OrderList } from '../src/OrderList';
import { ORDERS, type Order } from '../src/orders';

describe('lab 01 — toneFor', () => {
  it('maps each status to its tone', () => {
    expect(toneFor('paid')).toBe('success');
    expect(toneFor('placed')).toBe('info');
    expect(toneFor('shipped')).toBe('warning');
    expect(toneFor('cancelled')).toBe('neutral');
  });
});

const one: Order = { id: 'o-9', customer: 'Kai', status: 'paid', total: 120 };

describe('lab 01 — OrderCard', () => {
  it('renders id, status and total', () => {
    render(<OrderCard order={one} />);
    expect(screen.getByRole('heading', { name: 'o-9' })).toBeInTheDocument();
    expect(screen.getByText('paid')).toHaveClass('badge', 'badge-success');
    expect(screen.getByText('$120')).toBeInTheDocument();
  });
});

describe('lab 01 — OrderList', () => {
  it('renders one card per order, driven by data', () => {
    render(<OrderList orders={ORDERS} />);
    expect(screen.getByText('o-1001')).toBeInTheDocument();
    expect(screen.getByText('o-1002')).toBeInTheDocument();
    expect(screen.getByText('o-1003')).toBeInTheDocument();
    // three status badges, one per order
    expect(screen.getByText('paid')).toBeInTheDocument();
    expect(screen.getByText('placed')).toBeInTheDocument();
    expect(screen.getByText('shipped')).toBeInTheDocument();
  });

  it('renders nothing but the container for an empty list', () => {
    render(<OrderList orders={[]} />);
    expect(screen.queryByRole('article')).toBeNull();
  });
});
