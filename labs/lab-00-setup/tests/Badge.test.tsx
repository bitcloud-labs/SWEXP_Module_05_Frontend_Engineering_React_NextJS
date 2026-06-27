import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from '../src/Badge';

describe('lab 00 — first typed component', () => {
  it('renders the label text', () => {
    render(<Badge label="Paid" tone="success" />);
    expect(screen.getByText('Paid')).toBeInTheDocument();
  });

  it('applies the tone class', () => {
    render(<Badge label="Late" tone="danger" />);
    const el = screen.getByText('Late');
    expect(el).toHaveClass('badge', 'badge-danger');
  });

  it('drives the class from the tone prop (declarative)', () => {
    render(<Badge label="New" tone="info" />);
    expect(screen.getByText('New')).toHaveClass('badge-info');
  });
});
