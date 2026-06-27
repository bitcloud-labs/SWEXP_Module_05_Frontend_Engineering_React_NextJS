/**
 * Lab 09 — the accessible form component. See README.md.
 * Controlled inputs, per-field errors accessibly associated, submit disabled while
 * submitting. Built around the pure logic in orderForm.ts. No `any`, no `as`.
 */
import { useReducer, useState } from 'react';
import {
  validate,
  submitReducer,
  type OrderFormValues,
  type Errors,
} from './orderForm';

export interface OrderFormProps {
  /** Called only when validation passes. */
  onValidSubmit: (values: OrderFormValues) => void;
}

export function OrderForm({ onValidSubmit }: OrderFormProps) {
  const [values, setValues] = useState<OrderFormValues>({ email: '', amount: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [submit] = useReducer(submitReducer, { status: 'idle' });

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // TODO: const found = validate(values); setErrors(found);
    //       if (Object.keys(found).length === 0) onValidSubmit(values);
  }

  // The form below is wired for you; the inputs read from `values`. Your job is the
  // submit handler above (validate, set errors, call onValidSubmit only when clean).
  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        value={values.email}
        aria-invalid={errors.email ? true : undefined}
        aria-describedby={errors.email ? 'email-error' : undefined}
        onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
      />
      {errors.email && (
        <p id="email-error" role="alert">
          {errors.email}
        </p>
      )}

      <label htmlFor="amount">Amount</label>
      <input
        id="amount"
        name="amount"
        value={values.amount}
        aria-invalid={errors.amount ? true : undefined}
        aria-describedby={errors.amount ? 'amount-error' : undefined}
        onChange={(e) => setValues((v) => ({ ...v, amount: e.target.value }))}
      />
      {errors.amount && (
        <p id="amount-error" role="alert">
          {errors.amount}
        </p>
      )}

      <button type="submit" disabled={submit.status === 'submitting'}>
        Submit
      </button>
    </form>
  );
}
