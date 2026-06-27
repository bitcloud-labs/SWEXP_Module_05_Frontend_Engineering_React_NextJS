import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { OrderForm } from '../src/OrderForm';

describe('lab 09 — OrderForm (accessible, controlled)', () => {
  it('shows accessibly-associated per-field errors on an invalid submit', async () => {
    const user = userEvent.setup();
    const onValidSubmit = vi.fn();
    render(<OrderForm onValidSubmit={onValidSubmit} />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    // Errors are announced (role=alert) and associated to the inputs.
    const alerts = screen.getAllByRole('alert');
    expect(alerts.length).toBeGreaterThanOrEqual(2);
    expect(screen.getByLabelText('Email')).toHaveAccessibleDescription('Enter a valid email');
    expect(onValidSubmit).not.toHaveBeenCalled();
  });

  it('calls onValidSubmit with the typed values when valid', async () => {
    const user = userEvent.setup();
    const onValidSubmit = vi.fn();
    render(<OrderForm onValidSubmit={onValidSubmit} />);

    await user.type(screen.getByLabelText('Email'), 'a@b.com');
    await user.type(screen.getByLabelText('Amount'), '42');
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(onValidSubmit).toHaveBeenCalledWith({ email: 'a@b.com', amount: '42' });
  });
});
