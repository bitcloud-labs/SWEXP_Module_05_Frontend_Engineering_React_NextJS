# Lab 09 — Build Production Forms

**Lesson:** 09 · **Goal:** schema validation with typed per-field errors and a discriminated-union submission state.

## What you do
- In [`src/orderForm.ts`](src/orderForm.ts): implement `validate(values)` (email shape → `'Enter a valid email'`; amount required/numeric → `'Amount is required'`; positive → `'Amount must be positive'`) and `submitReducer` (the `idle → submitting → success | error` state machine, with an exhaustive `never` default).
- In [`src/OrderForm.tsx`](src/OrderForm.tsx): complete the submit handler — `validate(values)`, set the errors, and call `onValidSubmit(values)` **only** when there are none. The accessible markup (labels, `aria-describedby`, `role="alert"`, disabled-while-submitting) is wired for you.

```bash
npx vitest run labs/lab-09-forms
npm run check
```

## Definition of done
- All tests pass (pure `validate`/`submitReducer` + the form's error-association and valid-submit behaviour); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Note how the discriminated-union submit state makes contradictory combos (e.g. submitting + error) unrepresentable, and record the `never` error from an unhandled action.
