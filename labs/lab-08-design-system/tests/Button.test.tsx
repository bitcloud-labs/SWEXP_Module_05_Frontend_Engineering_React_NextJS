import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button, tokens } from '../src/Button';

describe('lab 08 — tokens', () => {
  it('is a source of truth with literal types', () => {
    expect(tokens.space.md).toBe('1rem');
    expect(tokens.color.danger).toBe('var(--danger)');
  });
});

describe('lab 08 — Button primitive', () => {
  it('defaults to primary/md', () => {
    render(<Button>Save</Button>);
    const btn = screen.getByRole('button', { name: 'Save' });
    expect(btn).toHaveClass('btn', 'btn-primary', 'btn-md');
  });

  it('reflects variant and size props', () => {
    render(
      <Button variant="danger" size="lg">
        Delete
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Delete' })).toHaveClass('btn-danger', 'btn-lg');
  });

  it('forwards native props (onClick, disabled, type)', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button type="submit" onClick={onClick}>
        Go
      </Button>,
    );
    const btn = screen.getByRole('button', { name: 'Go' });
    expect(btn).toHaveAttribute('type', 'submit');
    await user.click(btn);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('forwards the disabled attribute', () => {
    render(<Button disabled>Nope</Button>);
    expect(screen.getByRole('button', { name: 'Nope' })).toBeDisabled();
  });
});
