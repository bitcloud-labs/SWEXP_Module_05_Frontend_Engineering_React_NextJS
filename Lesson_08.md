# Lesson 08 — Build the Design System

> **Role:** Frontend Engineer · **Competency:** Design System · **Track:** DS · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      DS-4001
TITLE:       Forge's styles are ad-hoc; build a consistent design system
PRIORITY:    P2
TYPE:        Architecture / Design
DESCRIPTION: Colors, spacing, and component styles are hardcoded and inconsistent
             across the app. Build a small design system: design tokens, and a set
             of typed primitive components (Button, Input, Card, Badge) with
             variant props, so the product looks consistent and changes propagate
             from one source of truth.

ACCEPTANCE CRITERIA:
  - Design tokens (color, spacing, typography) defined as a single source of truth
  - Primitive components expose typed variant props (no arbitrary class strings)
  - Variants are constrained by types (illegal variants don't compile)
  - The system is documented enough for a teammate to use without reading source
```

## 🏢 Business Context

Without a design system, every engineer reinvents the button, and the product looks stitched together. A design system is a single source of truth for the visual language (tokens) and a library of typed primitives that encode the allowed variations. It's the same principle as a domain model (Module 04): make the *valid* options expressible and the invalid ones impossible — `<Button variant="ghost">` works, `<Button variant="sparkly">` doesn't compile.

## 🎯 Learning Objectives

- Define design tokens (color, spacing, typography) as one source of truth
- Build typed primitive components with constrained variant props
- Make illegal variants unrepresentable at the type level
- Document the system so others can use it without reading the source

## 📚 Technical Deep Dive

**Tokens are the vocabulary.** Centralize the primitive design values so nothing is hardcoded:

```ts
export const tokens = {
  color: { bg: 'var(--bg)', fg: 'var(--fg)', accent: 'var(--accent)', danger: 'var(--danger)' },
  space: { sm: '0.5rem', md: '1rem', lg: '1.5rem' },
  radius: { md: '8px', lg: '12px' },
} as const;
```
`as const` makes the values literal types, so consumers get autocomplete and typo protection. In practice tokens are often CSS variables (themable) referenced by name.

**Typed variant props.** A primitive constrains its variations with literal unions:

```tsx
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type ButtonSize = 'sm' | 'md' | 'lg';
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}
export function Button({ variant = 'primary', size = 'md', ...rest }: ButtonProps) {
  return <button className={`btn btn-${variant} btn-${size}`} {...rest} />;
}
```
Extending `React.ButtonHTMLAttributes` means the primitive accepts standard button props (`onClick`, `disabled`, `type`) for free — and `variant="sparkly"` is a compile error.

**Composition and consistency.** Higher-level components are built from primitives, so the visual language stays consistent and a token change propagates everywhere. Approaches vary (CSS variables + utility classes, CSS Modules, CVA, Tailwind) — the constant is *typed variants over arbitrary class strings*.

**Document by types + examples.** The props interface is half the documentation; a short usage example per primitive is the other half. A teammate should never need to read the implementation to use a `Button` correctly.

### Common gotchas
- Hardcoding colors/spacing in components instead of referencing tokens.
- A `className: string` prop escape hatch that lets anything through (defeats the constrained variants).
- Variants typed as `string` rather than a literal union (typos compile).
- Primitives that don't forward standard HTML props, so consumers can't set `onClick`/`disabled`.

## 🧪 Hands-on Labs

Work through **`labs/lab-08-design-system.md`**. You'll define a typed `tokens` object and build `Button`/`Badge`/`Input` primitives with constrained variant props that extend the right HTML attributes. The lab proves an illegal variant fails to compile and that standard props (e.g. `onClick`, `disabled`) are accepted — all type-checked against real React types.

## 🔍 Engineering Investigation

Find the hardcoded style values scattered across the app and map them to tokens. After building the primitives, confirm an illegal `variant` is a compile error and that changing a token propagates to every consumer. Record how many ad-hoc button styles collapsed into one primitive.

## 🤖 AI Engineering Exercise

Ask an AI to "build a Button component with variants." **Verify** variants are a literal union (not `string`), it forwards native button props, and it references tokens rather than hardcoded values. **Log** where the AI used a loose `string` variant or a hardcoded color and your fix.

## 📝 Assignment

Submit: the tokens source of truth, the typed primitives with constrained variants, evidence an illegal variant fails to compile while native props are accepted, and a one-page "how to use these primitives" doc driven by the types.

## 🚀 Stretch Goal

Add a `Stack`/`Box` layout primitive that maps `gap`/`padding` props to spacing tokens (typed to the token keys), so layout uses the system too. Explain how typing props to token keys prevents off-scale values.

## ✅ Definition of Done

- [ ] Tokens defined as a single source of truth
- [ ] Typed primitives with constrained variant props
- [ ] Illegal variants don't compile; native props forwarded
- [ ] System documented via types + examples
- [ ] Type-checks clean

## 🪞 Reflection

How is a design system the UI version of a domain model? Where will constrained variant types save the most bugs as more engineers touch Forge?
