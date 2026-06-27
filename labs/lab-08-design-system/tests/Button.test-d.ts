import { test, expectTypeOf } from 'vitest';
import type { ButtonProps, ButtonVariant, SpaceToken } from '../src/Button';
import type { ButtonHTMLAttributes } from 'react';

test('ButtonVariant is the exact literal union', () => {
  expectTypeOf<ButtonVariant>().toEqualTypeOf<'primary' | 'secondary' | 'ghost' | 'danger'>();
});

test('SpaceToken is derived from the tokens (sm | md | lg)', () => {
  expectTypeOf<SpaceToken>().toEqualTypeOf<'sm' | 'md' | 'lg'>();
});

test('ButtonProps extends native button attributes (onClick is accepted)', () => {
  expectTypeOf<ButtonProps>().toMatchTypeOf<ButtonHTMLAttributes<HTMLButtonElement>>();
  expectTypeOf<ButtonProps['onClick']>().toEqualTypeOf<
    ButtonHTMLAttributes<HTMLButtonElement>['onClick']
  >();
});
