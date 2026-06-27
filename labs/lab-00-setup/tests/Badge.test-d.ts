import { test, expectTypeOf } from 'vitest';
import type { Tone, BadgeProps } from '../src/Badge';

test('Tone is the exact literal union', () => {
  expectTypeOf<Tone>().toEqualTypeOf<'info' | 'success' | 'danger'>();
});

test('BadgeProps.tone is constrained to Tone (a wrong tone cannot type-check)', () => {
  expectTypeOf<BadgeProps['tone']>().toEqualTypeOf<Tone>();
  expectTypeOf<BadgeProps['label']>().toEqualTypeOf<string>();
});
