# Lesson 09 — Build Production Forms

> **Role:** Frontend Engineer · **Competency:** Forms · **Track:** FORM · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      FORM-4010
TITLE:       Forge's forms accept bad data and give users no feedback
PRIORITY:    P1
TYPE:        Feature
DESCRIPTION: The order/settings forms submit unvalidated, show no errors, don't
             indicate progress, and lose data on failure. Build production forms:
             controlled inputs, schema validation with typed errors, accessible
             error display, and correct submission/loading/success/error states.

ACCEPTANCE CRITERIA:
  - Inputs are controlled and the form state is typed
  - Validation runs against a schema; errors are typed and shown per field
  - Submission states (idle/submitting/success/error) are modeled explicitly
  - Errors are associated with inputs accessibly (labels, aria-describedby)
```

## 🏢 Business Context

Forms are where users hand you data and where most user-facing bugs live: silent acceptance of invalid input, no feedback while submitting, lost work on failure, and inaccessible error messages screen-reader users never hear. A production form validates against a schema, shows clear per-field errors, models every submission state, and is fully accessible. Validation here is the boundary discipline from Module 04 applied to user input.

## 🎯 Learning Objectives

- Build controlled inputs with typed form state
- Validate against a schema and surface typed, per-field errors
- Model submission states explicitly (a discriminated union)
- Associate errors with inputs accessibly

## 📚 Technical Deep Dive

**Controlled inputs** derive value from state and update on change (Lesson 2), so the form state is the single source of truth:

```tsx
const [values, setValues] = useState({ email: '', amount: '' });
<input value={values.email} onChange={e => setValues(v => ({ ...v, email: e.target.value }))} />
```

**Schema validation** centralizes the rules and yields typed errors. A schema library (e.g. Zod) defines the shape once and validates at submit (and optionally on blur):

```ts
const OrderForm = z.object({
  email: z.string().email('Enter a valid email'),
  amount: z.coerce.number().positive('Amount must be positive'),
});
type OrderForm = z.infer<typeof OrderForm>;          // the type is derived from the schema
const result = OrderForm.safeParse(values);          // { success, data | error }
```
Deriving the type from the schema keeps validation and types in sync — change a rule, the type follows.

**Per-field errors.** Map validation issues to fields and render them next to the input:

```tsx
type Errors = Partial<Record<keyof OrderForm, string>>;
```

**Submission state is a discriminated union**, not loose booleans:

```tsx
type SubmitState =
  | { status: 'idle' } | { status: 'submitting' }
  | { status: 'success' } | { status: 'error'; message: string };
```
This makes "submitting and error at once" unrepresentable (Module 04) and drives the button/disabled/feedback UI from one value.

**Accessibility (preview of Lesson 11).** Every input needs a `<label htmlFor>`; errors are linked with `aria-describedby` and announced (`role="alert"`), so the error is perceivable, not just visible. Disable the submit button while submitting and keep entered data on failure.

### Common gotchas
- Uncontrolled inputs with ad-hoc validation scattered in handlers.
- Boolean soup (`isSubmitting`, `hasError`, `isSuccess`) that can contradict — use a discriminated union.
- Errors shown only as red text with no programmatic association (inaccessible).
- Clearing the form (losing the user's data) on a failed submit.

## 🧪 Hands-on Labs

Work through **`labs/lab-09-forms.md`**. You'll build the Forge order form: controlled inputs, a schema with a derived type, per-field typed errors, and a discriminated-union submission state. The validation logic and the submit-state reducer are extracted and unit-tested in Node (valid passes, each invalid field produces the right error, illegal submission states are unrepresentable), and the form component type-checks against real React types.

## 🔍 Engineering Investigation

List every state the form can be in (each field valid/invalid, idle/submitting/success/error) and confirm each is handled and accessible. Submit invalid data and verify per-field errors appear and are programmatically associated. Add a contradictory boolean-state bug, then show the discriminated union makes it unrepresentable.

## 🤖 AI Engineering Exercise

Ask an AI to "build a validated form." **Verify** it uses controlled inputs, a schema with a derived type, a discriminated-union submit state (not boolean soup), and accessible error association. **Log** where it used contradictory booleans or inaccessible errors and your fix.

## 📝 Assignment

Submit: the form with controlled inputs, schema + derived type, per-field errors, the discriminated-union submit state (with passing Node tests of validation and state logic), and evidence errors are accessibly associated.

## 🚀 Stretch Goal

Implement the form as a Next.js Server Action with progressive enhancement (works without JS) and `useFormStatus` for the pending state. Explain the resilience benefit.

## ✅ Definition of Done

- [ ] Controlled inputs with typed form state
- [ ] Schema validation with typed, per-field errors
- [ ] Submission states modeled as a discriminated union
- [ ] Errors accessibly associated with inputs
- [ ] Validation/state logic unit-tested; component type-checks clean

## 🪞 Reflection

Which form state is most often skipped, and how does it hurt users? How did modeling submission as a discriminated union compare to tracking separate booleans?
