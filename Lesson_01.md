# Lesson 01 — Componentize the Legacy UI

> **Role:** Frontend Engineer · **Competency:** React Components · **Track:** UI · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      UI-1010
TITLE:       The Forge UI is one giant template; break it into components
PRIORITY:    P1
TYPE:        Refactor / Architecture
DESCRIPTION: The legacy Forge dashboard is a single sprawling block of markup
             with copy-pasted card and badge HTML. Decompose it into small,
             reusable, typed React components with clear prop contracts, and
             render the dashboard as a composition of them driven by data.

ACCEPTANCE CRITERIA:
  - The UI is decomposed into single-responsibility components
  - Each component has a typed props interface (no implicit any)
  - Lists are rendered with `.map` and stable `key`s
  - Presentation is driven by props/data, not duplicated markup
```

## 🏢 Business Context

Copy-pasted markup is the UI equivalent of copy-pasted types (Module 04): it drifts, and a change in one place is forgotten in five others. Componentizing replaces duplication with one definition and many instances — fix the `Card` once and every card updates. Typed props make each component a contract the compiler enforces, so a teammate can use `Badge` correctly without reading its source.

## 🎯 Learning Objectives

- Decompose a UI into single-responsibility components
- Define typed props interfaces and destructure them
- Render lists with `.map` and correct `key` usage
- Compose components into a page driven by data

## 📚 Technical Deep Dive

**A component is a typed function returning UI.**

```tsx
interface BadgeProps { label: string; tone: 'info' | 'success' | 'danger'; }
export function Badge({ label, tone }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
```
The `tone` literal union means `tone="purple"` is a compile error — the same illegal-states-unrepresentable discipline from Module 04, now for UI props.

**Composition over duplication.** Build small pieces and assemble them:

```tsx
function OrderCard({ order }: { order: Order }) {
  return (
    <article className="card">
      <h3>{order.id}</h3>
      <Badge label={order.status} tone={toneFor(order.status)} />
      <p>{formatMoney(order.total)}</p>
    </article>
  );
}
```

**Lists and keys.** Render collections with `.map`, giving each item a **stable, unique `key`** so React can track it across renders:

```tsx
{orders.map(o => <OrderCard key={o.id} order={o} />)}
```
Use a real id, never the array index for dynamic lists — index keys cause subtle bugs when items reorder or are removed.

**`children` and composition.** A component can wrap arbitrary content:

```tsx
function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}
```

**Single responsibility.** Each component should do one thing. If a component renders a list *and* fetches data *and* formats currency, split it. Small components are testable, reusable, and easy to reason about.

### Common gotchas
- Using the array index as `key` in a dynamic list (reorder/delete bugs).
- One giant component that does everything — decompose it.
- Untyped props (implicit `any`) — every component gets a props interface.
- Forgetting JSX attribute names differ from HTML (`className`, not `class`).

## 🧪 Hands-on Labs

Work through **`labs/lab-01-components.md`**. You'll get the legacy Forge dashboard as one block of duplicated markup, decompose it into typed `Badge`, `Card`, and `OrderList` components, render the list with proper keys, and confirm the props contracts hold (a wrong `tone` or a missing prop fails to compile).

## 🔍 Engineering Investigation

Identify every piece of duplicated markup in the legacy block and map it to a component. After componentizing, count how many places a "change the card layout" edit now touches (one) versus before (many). Record a wrong-prop compile error as evidence the contracts are real.

## 🤖 AI Engineering Exercise

Ask an AI to "split this markup into React components." **Verify** the result type-checks, uses stable keys (not indexes), and gives every component a typed props interface. **Log** where the AI used an index key or left props untyped, and how you fixed it.

## 📝 Assignment

Submit the componentized dashboard: the typed components, the data-driven list render with keys, a before/after of one duplicated element collapsed to one component, and a wrong-prop compile error proving the contract.

## 🚀 Stretch Goal

Make one component polymorphic with a discriminated union prop (e.g. a `Cell` that renders text, a badge, or a link based on a `kind` tag) and handle each variant — reusing your Module 04 discriminated-union skills in JSX.

## ✅ Definition of Done

- [ ] UI decomposed into single-responsibility components
- [ ] Every component has a typed props interface
- [ ] Lists rendered with `.map` and stable keys
- [ ] Presentation driven by data; duplication removed
- [ ] `tsc --noEmit` clean; a wrong-prop test errors

## 🪞 Reflection

Which duplicated markup was riskiest before componentizing, and why? How do typed props change what a teammate needs to know to use your component?
