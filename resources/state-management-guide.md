# State Management Guide

## UI = f(state)
You never mutate the DOM. You change state; React re-renders. Every screen is some state — debugging becomes "what state produced this?"

## useState
```tsx
const [query, setQuery] = useState('');
<input value={query} onChange={e => setQuery(e.target.value)} />   // controlled
```

## Immutable updates
Produce new values so React detects the change:
```tsx
setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'paid' } : o));  // new array, new object
```
Mutating (`orders.push`, `o.status = …`) won't re-render.

## Derive, don't store
Compute from state during render instead of storing (which desyncs):
```tsx
const visible = orders.filter(o => o.status === filter);   // always correct
```

## useReducer for complex/multi-field state
A reducer with a discriminated-union action centralizes transitions (Module 04):
```tsx
type Action = { type: 'setFilter'; filter: Filter } | { type: 'markPaid'; id: string };
function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'setFilter': return { ...s, filter: a.filter };
    case 'markPaid':  return { ...s, orders: s.orders.map(o => o.id === a.id ? { ...o, status: 'paid' } : o) };
    default: { const _e: never = a; return s; }   // exhaustive
  }
}
```

## Where state lives
- **Local/colocated** — default; in the component that needs it.
- **Lifted** — when a couple of nearby components share it.
- **Context** — genuinely global, low-frequency (user, theme).
- **State library** — large/complex shared state with many updates; only when Context's costs bite.

## Gotchas
- Mutation; stored-derived-state; stale closures (use `setX(prev => …)`).
- Reaching for global state by default.
