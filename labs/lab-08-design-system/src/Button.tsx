/**
 * Lab 08 — Build the design system. See README.md.
 * Typed tokens (as const → literal types) + a primitive that FORWARDS native
 * button attributes and rejects illegal variants. No `any`, no `as`.
 */
import type { ButtonHTMLAttributes } from 'react';

export const tokens = {
  color: { fg: 'var(--fg)', bg: 'var(--bg)', accent: 'var(--accent)', danger: 'var(--danger)' },
  space: { sm: '0.5rem', md: '1rem', lg: '1.5rem' },
  radius: { md: '8px', lg: '12px' },
} as const; // `as const` → literal types, autocomplete, no typos

export type SpaceToken = keyof typeof tokens.space;

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

// extends native button attributes → onClick / disabled / type come for free.
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

/**
 * Render a <button className={`btn btn-<variant> btn-<size>`} {...rest} />.
 * `variant` defaults to 'primary', `size` to 'md'. Spread the remaining native
 * props (onClick, disabled, type, children, ...) onto the button.
 */
export function Button({ variant = 'primary', size = 'md', ...rest }: ButtonProps) {
  // TODO: return the <button> with the computed className and spread `rest`.
  return null;
}
