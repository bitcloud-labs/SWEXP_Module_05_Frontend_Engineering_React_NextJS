import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderLocation } from '../src/boundary';
import { toStatus, StatusFilter, type Status } from '../src/StatusFilter';

describe('lab 06 — renderLocation decision', () => {
  it('data-only concerns render on the server', () => {
    expect(renderLocation({ needsData: true, needsInteractivity: false })).toBe('server');
  });
  it('static concerns render on the server', () => {
    expect(renderLocation({ needsData: false, needsInteractivity: false })).toBe('server');
  });
  it('interactive concerns render on the client', () => {
    expect(renderLocation({ needsData: false, needsInteractivity: true })).toBe('client');
  });
  it('interactivity wins when a concern needs both', () => {
    expect(renderLocation({ needsData: true, needsInteractivity: true })).toBe('client');
  });
});

describe('lab 06 — toStatus guard', () => {
  it('accepts valid statuses', () => {
    expect(toStatus('paid')).toBe('paid');
    expect(toStatus('all')).toBe('all');
  });
  it('rejects anything else', () => {
    expect(toStatus('purple')).toBeNull();
    expect(toStatus('')).toBeNull();
  });
});

const options: Status[] = ['all', 'placed', 'paid', 'shipped'];

describe('lab 06 — StatusFilter (controlled client leaf)', () => {
  it('renders an option per status and reflects the controlled value', () => {
    render(<StatusFilter value="paid" options={options} onChange={() => {}} />);
    const select = screen.getByRole('combobox', { name: /filter by status/i }) as HTMLSelectElement;
    expect(select.value).toBe('paid');
    expect(screen.getAllByRole('option')).toHaveLength(4);
  });

  it('calls onChange with the selected status', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StatusFilter value="all" options={options} onChange={onChange} />);
    await user.selectOptions(screen.getByRole('combobox', { name: /filter by status/i }), 'shipped');
    expect(onChange).toHaveBeenCalledWith('shipped');
  });
});
