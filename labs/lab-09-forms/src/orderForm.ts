/**
 * Lab 09 — Production forms (pure logic). See README.md.
 * Schema validation with typed per-field errors + a discriminated-union submission
 * state machine (illegal combos like submitting+error are unrepresentable).
 * No `any`, no `as`.
 */
export interface OrderFormValues {
  email: string;
  amount: string;
}

export type Errors = Partial<Record<keyof OrderFormValues, string>>;

/**
 * Validate the form values; return one message per invalid field (none → {}):
 * - email: must match a basic email shape → 'Enter a valid email'
 * - amount: required & numeric → 'Amount is required'; must be > 0 → 'Amount must be positive'
 */
export function validate(v: OrderFormValues): Errors {
  // TODO: build and return the errors object.
  return {};
}

// Submission state is a discriminated union — illegal combos are unrepresentable.
export type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success' }
  | { status: 'error'; message: string };

export type SubmitAction =
  | { type: 'submit' }
  | { type: 'succeed' }
  | { type: 'fail'; message: string }
  | { type: 'reset' };

/**
 * Drive the submission state machine. The `default` branch assigns `action` to a
 * `never` so an unhandled action is a COMPILE error (exhaustiveness).
 */
export function submitReducer(state: SubmitState, action: SubmitAction): SubmitState {
  // TODO: submit→submitting, succeed→success, fail→{error,message}, reset→idle; exhaustive default.
  return state;
}
