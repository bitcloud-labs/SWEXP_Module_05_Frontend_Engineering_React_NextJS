# Lab 08 — Build the Design System

**Lesson:** 08 · **Goal:** define typed design tokens and primitive components with constrained variant props; illegal variants don't compile.

## Goal
Replace ad-hoc styles with a small system: a tokens source of truth and typed `Button`/`Badge` primitives that forward native props and reject illegal variants.

## Setup
```bash
cd /tmp/swexp-fe
cat > tokens.ts <<'TS'
export const tokens = {
  color: { fg: 'var(--fg)', bg: 'var(--bg)', accent: 'var(--accent)', danger: 'var(--danger)' },
  space: { sm: '0.5rem', md: '1rem', lg: '1.5rem' },
  radius: { md: '8px', lg: '12px' },
} as const;   // `as const` → literal types, autocomplete, no typos
export type SpaceToken = keyof typeof tokens.space;
TS
cat > Button.tsx <<'TSX'
import type { ButtonHTMLAttributes } from 'react';
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';
// extends native button attributes → onClick/disabled/type come for free
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
export function Button({ variant = 'primary', size = 'md', ...rest }: ButtonProps) {
  return <button className={`btn btn-${variant} btn-${size}`} {...rest} />;
}
TSX
echo "Build the primitives, then type-check (illegal variant must fail; native props must be accepted)."
```

## Tasks
1. **Tokens as truth.** Reference `tokens` instead of hardcoding colors/spacing. Type a `SpaceToken` from the keys.
2. **Typed primitives.** Build `Button` (above) and a `Badge` with a constrained `tone` union; both extend the right HTML attributes so native props pass through.
3. **Prove constraints.** Confirm `tsc --noEmit` is clean for valid usage, then (a) pass `variant="sparkly"` and record the `TS2322`, and (b) confirm `onClick`/`disabled` are accepted because you extended `ButtonHTMLAttributes`.
4. **Propagation.** Change a token and note that every consumer reflects it (one source of truth).
5. **Document.** Write a short "how to use these primitives" driven by the props types (no need to read the source).

## Deliverable
The tokens source of truth; the typed primitives; the clean check; the illegal-variant `TS2322`; evidence native props are accepted; and the one-page usage doc.

## Cleanup
```bash
rm -f /tmp/swexp-fe/tokens.ts /tmp/swexp-fe/Button.tsx
```

## Check
`../solutions/lab-08-solution.md`.
