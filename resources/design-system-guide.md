# Design System Guide

## Tokens = the vocabulary (one source of truth)
```ts
export const tokens = {
  color: { fg: 'var(--fg)', bg: 'var(--bg)', accent: 'var(--accent)', danger: 'var(--danger)' },
  space: { sm: '0.5rem', md: '1rem', lg: '1.5rem' },
  radius: { md: '8px', lg: '12px' },
} as const;            // literal types → autocomplete + typo protection
export type SpaceToken = keyof typeof tokens.space;
```
Often these map to CSS variables for theming. Nothing hardcoded in components.

## Typed primitives with constrained variants
```tsx
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant; size?: 'sm' | 'md' | 'lg';
}
export function Button({ variant = 'primary', size = 'md', ...rest }: ButtonProps) {
  return <button className={`btn btn-${variant} btn-${size}`} {...rest} />;
}
```
Extending `ButtonHTMLAttributes` forwards native props (`onClick`, `disabled`, `type`) for free; `variant="sparkly"` is a compile error.

## Why it's a domain model for UI
Constrained variant unions make valid options expressible and invalid ones impossible — the Module 04 discipline applied to props. A token change propagates to every consumer.

## Documentation
The props interface is half the docs; a short usage example per primitive is the other half. A teammate shouldn't read the implementation to use a `Button`.

## Gotchas
- Hardcoded colors/spacing instead of tokens.
- `variant: string` (typos compile) or an open `className` escape hatch.
- Primitives that don't forward native props.
