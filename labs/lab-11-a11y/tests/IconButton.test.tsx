import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { nextFocusIndex, IconButton } from '../src/IconButton';

describe('lab 11 — nextFocusIndex (focus trap math)', () => {
  it('advances on Tab', () => {
    expect(nextFocusIndex(0, 3, false)).toBe(1);
    expect(nextFocusIndex(1, 3, false)).toBe(2);
  });
  it('wraps forward at the end', () => {
    expect(nextFocusIndex(2, 3, false)).toBe(0);
  });
  it('retreats on Shift+Tab and wraps at the start', () => {
    expect(nextFocusIndex(1, 3, true)).toBe(0);
    expect(nextFocusIndex(0, 3, true)).toBe(2);
  });
  it('returns -1 when there is nothing to focus', () => {
    expect(nextFocusIndex(0, 0, false)).toBe(-1);
  });
});

describe('lab 11 — IconButton (semantic, accessible)', () => {
  it('renders a real button with an accessible name', () => {
    render(<IconButton label="Close">✕</IconButton>);
    const btn = screen.getByRole('button', { name: 'Close' });
    expect(btn).toBeInTheDocument();
    expect(btn).toHaveAccessibleName('Close');
  });

  it('is keyboard-operable (Enter/Space fire onClick via native button)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton label="Save" onClick={onClick}>
        💾
      </IconButton>,
    );
    screen.getByRole('button', { name: 'Save' }).focus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalled();
  });
});
