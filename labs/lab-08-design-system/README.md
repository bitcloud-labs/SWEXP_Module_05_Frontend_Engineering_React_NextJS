# Lab 08 — Build the Design System

**Lesson:** 08 · **Goal:** typed design tokens + a primitive with constrained variant props that forwards native attributes.

## What you do
In [`src/Button.tsx`](src/Button.tsx), implement the `Button` primitive: render
`<button className={`btn btn-<variant> btn-<size>`} {...rest} />` with `variant` defaulting to `'primary'`
and `size` to `'md'`. Because `ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>`, native props
(`onClick`, `disabled`, `type`, `children`) pass through; an illegal `variant="sparkly"` would not type-check.
The `tokens` object (`as const`) and `SpaceToken` are given.

```bash
npx vitest run labs/lab-08-design-system
npm run test:types        # variant union + native-attr contract
npm run check
```

## Definition of done
- Behaviour tests pass; the `*.test-d.ts` contracts hold; `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Record the `TS2322` from an illegal variant, confirm `onClick`/`disabled` are accepted (you extended the HTML attrs), change a token and note every consumer reflects it, and write the one-page "how to use these primitives" doc.
