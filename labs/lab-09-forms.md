# Lab 09 — Build Production Forms

**Lesson:** 09 · **Goal:** a controlled, schema-validated form with typed per-field errors and a discriminated-union submission state.

## Goal
Build the Forge order form so it validates input, shows typed per-field errors, and models every submission state — with the validation and state logic unit-tested.

## Setup
```bash
cd /tmp/swexp-fe
cat > orderForm.ts <<'TS'
// Pure form logic, testable without React. (In the component, useState holds `values`.)
export interface OrderFormValues { email: string; amount: string; }
export type Errors = Partial<Record<keyof OrderFormValues, string>>;

export function validate(v: OrderFormValues): Errors {
  const errors: Errors = {};
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v.email)) errors.email = 'Enter a valid email';
  const amount = Number(v.amount);
  if (!v.amount.trim() || Number.isNaN(amount)) errors.amount = 'Amount is required';
  else if (amount <= 0) errors.amount = 'Amount must be positive';
  return errors;
}

// Submission state is a discriminated union — illegal combos (submitting + error) are unrepresentable.
export type SubmitState =
  | { status: 'idle' } | { status: 'submitting' }
  | { status: 'success' } | { status: 'error'; message: string };
export type SubmitAction =
  | { type: 'submit' } | { type: 'succeed' } | { type: 'fail'; message: string } | { type: 'reset' };

export function submitReducer(state: SubmitState, action: SubmitAction): SubmitState {
  switch (action.type) {
    case 'submit':  return { status: 'submitting' };
    case 'succeed': return { status: 'success' };
    case 'fail':    return { status: 'error', message: action.message };
    case 'reset':   return { status: 'idle' };
    default: { const _e: never = action; return state; }
  }
}
TS
echo "Build the form component around this logic; type-check + unit-test in Node."
```

## Tasks
1. **Controlled inputs** with typed `values` state; each input's value comes from state and updates on change.
2. **Validate against the schema** (`validate`) — show per-field errors next to inputs; type errors as `Partial<Record<keyof Values, string>>`.
3. **Model submission** with the `SubmitState` discriminated union via `submitReducer`; drive the button/disabled/feedback from the single state value.
4. **Accessibility:** each input has a `<label htmlFor>`, errors are linked with `aria-describedby` and announced (`role="alert"`); the submit button is disabled while `submitting`; entered data survives a failed submit.
5. **Prove the model:** add a contradictory boolean-state attempt and note the discriminated union makes it unrepresentable; show the `never` error from an unhandled action.
6. **Unit-test** `validate` (valid passes; each invalid field yields the right error) and `submitReducer` in Node.

## Deliverable
The form component; passing Node tests for `validate` and `submitReducer`; the accessible per-field error association; and evidence the discriminated-union submit state prevents contradictory states (plus the `never` error).

## Cleanup
```bash
rm -f /tmp/swexp-fe/orderForm.ts
```

## Check
`../solutions/lab-09-solution.md`.
