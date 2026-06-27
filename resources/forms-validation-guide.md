# Forms & Validation Guide

## Controlled inputs
State is the single source of truth:
```tsx
const [values, setValues] = useState({ email: '', amount: '' });
<input value={values.email} onChange={e => setValues(v => ({ ...v, email: e.target.value }))} />
```

## Schema validation with a derived type
Define the shape once; derive the type so rules and types can't drift:
```ts
const OrderForm = z.object({
  email: z.string().email('Enter a valid email'),
  amount: z.coerce.number().positive('Amount must be positive'),
});
type OrderForm = z.infer<typeof OrderForm>;
const result = OrderForm.safeParse(values);   // { success, data | error }
```
(Or a hand-written `validate(values): Partial<Record<keyof Values, string>>`.)

## Per-field, typed errors
```ts
type Errors = Partial<Record<keyof OrderForm, string>>;
```
Render each error next to its input.

## Submission state = discriminated union
```ts
type SubmitState =
  | { status: 'idle' } | { status: 'submitting' }
  | { status: 'success' } | { status: 'error'; message: string };
```
No boolean soup — "submitting + error at once" is unrepresentable (Module 04). Drive the button/disabled/feedback from this one value.

## Accessibility (see the a11y checklist)
`<label htmlFor>` on every input; errors linked with `aria-describedby` + `role="alert"`; submit disabled while submitting; entered data preserved on failure.

## Gotchas
- Uncontrolled inputs with scattered ad-hoc validation.
- Contradictory booleans instead of a union.
- Inaccessible errors; clearing the form on a failed submit.
