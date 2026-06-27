# Component Patterns

## A component is a typed function of props
```tsx
interface BadgeProps { label: string; tone: 'info' | 'success' | 'danger'; }
export function Badge({ label, tone }: BadgeProps) {
  return <span className={`badge badge-${tone}`}>{label}</span>;
}
```
Literal-union props make illegal values (`tone="purple"`) compile errors — a domain model for UI.

## Composition over duplication
Build small pieces; assemble them. One `OrderCard` definition, many instances — fix it once, every card updates.
```tsx
<OrderList orders={orders} />   // maps orders → <OrderCard> → <Badge>
```

## Lists and keys
```tsx
{orders.map(o => <OrderCard key={o.id} order={o} />)}
```
Use a **stable, unique** key (an id), never the array index for dynamic lists (reorder/delete bugs).

## children & wrappers
```tsx
function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return <section><h2>{title}</h2>{children}</section>;
}
```

## Single responsibility
One component, one job. If it fetches *and* lists *and* formats, split it. Small components are testable and reusable.

## Polymorphic props (discriminated unions)
```tsx
type Cell = { kind: 'text'; value: string } | { kind: 'badge'; tone: Tone; value: string };
function Cell(c: Cell) { return c.kind === 'text' ? <span>{c.value}</span> : <Badge tone={c.tone} label={c.value} />; }
```

## Gotchas
- Index keys in dynamic lists; untyped props (implicit `any`).
- One giant component; `class` instead of `className`.
- Reaching into the DOM instead of rendering from props/state.
