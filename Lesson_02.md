# Lesson 02 — Make the Interface Interactive

> **Role:** Frontend Engineer · **Competency:** State Management · **Track:** STATE · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      STATE-2001
TITLE:       The Forge dashboard is static; make it respond to the user
PRIORITY:    P1
TYPE:        Feature
DESCRIPTION: The componentized dashboard renders data but does nothing when the
             user interacts. Add local component state so filters, toggles, and a
             status editor work — the UI must update as a function of state, with
             events updating state rather than the DOM directly.

ACCEPTANCE CRITERIA:
  - Local state is managed with useState (typed)
  - The UI is a pure function of state; events update state, never the DOM
  - State updates are immutable; derived values are computed, not stored
  - More complex state uses useReducer with typed actions
```

## 🏢 Business Context

A product is interactive: users filter, toggle, edit. The discipline that keeps interactivity maintainable is **UI = f(state)** — you never reach into the DOM to change text; you change state and let React re-render. This is the declarative model paying off: every possible screen is described by some state, so bugs become "what state produced this?" rather than "which of fifty DOM mutations went wrong?"

## 🎯 Learning Objectives

- Manage local state with `useState` (properly typed)
- Keep the UI a pure function of state; update state on events
- Update state immutably; derive values instead of storing them
- Model more complex state transitions with `useReducer` and typed actions

## 📚 Technical Deep Dive

**`useState`** holds a value across renders and triggers a re-render when it changes:

```tsx
const [query, setQuery] = useState('');
return <input value={query} onChange={e => setQuery(e.target.value)} />;
```
The input is **controlled**: its value comes from state, and the event updates state. The DOM is never touched directly.

**Immutable updates.** Never mutate state; produce a new value so React detects the change:

```tsx
setOrders(prev => prev.map(o => o.id === id ? { ...o, status: 'paid' } : o));  // new array, new object
```
Mutating (`orders.push(...)`, `o.status = 'paid'`) won't trigger a render and breaks reasoning.

**Derive, don't store.** Compute values from state during render instead of storing them in another state (which can desync):

```tsx
const visible = orders.filter(o => o.status === filter);  // derived each render — always correct
```

**`useReducer` for complex state.** When updates are multi-field or follow rules, a reducer with typed actions (a discriminated union — Module 04) centralizes the logic and makes illegal transitions hard:

```tsx
type Action = { type: 'setFilter'; filter: Status } | { type: 'clear' };
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'setFilter': return { ...state, filter: action.filter };
    case 'clear':     return { ...state, filter: 'all' };
    default: { const _e: never = action; return state; }   // exhaustive
  }
}
```

**State colocation.** Keep state as local as possible — in the component that needs it. Lift it only when two components must share it (Lesson 4 handles the global case).

### Common gotchas
- Mutating state directly (no re-render; subtle bugs).
- Storing derived data in state and letting it desync — derive it instead.
- Stale closures: use the updater form `setX(prev => …)` when the new value depends on the old.
- Reaching for the DOM (`element.value = …`) instead of state.

## 🧪 Hands-on Labs

Work through **`labs/lab-02-state.md`**. You'll add a controlled search filter and a status toggle to the dashboard, and implement the filter/edit logic as a typed `useReducer`. The reducer's logic is extracted so you can unit-test it in Node, and the component type-checks against real React types.

## 🔍 Engineering Investigation

Add a deliberate mutation bug (`orders.push(...)`) and observe that the UI doesn't update; then fix it immutably and watch it work. Record why mutation breaks the model. Then prove your reducer is exhaustive by adding an unhandled action and reading the `never` error.

## 🤖 AI Engineering Exercise

Ask an AI to "add filtering to this component." **Verify** it updates state immutably, derives the visible list rather than storing it, and types the state/handlers. **Log** any mutation or stored-derived-state the AI introduced and how you corrected it.

## 📝 Assignment

Submit the interactive dashboard: controlled inputs, the typed reducer (with passing Node tests of its logic), evidence that a mutation bug fails to update the UI while the immutable version works, and the `never` exhaustiveness error from an unhandled action.

## 🚀 Stretch Goal

Add an "undo" by keeping a small history stack in the reducer state. Note how a reducer makes time-travel-style features tractable versus scattered `useState` calls.

## ✅ Definition of Done

- [ ] Local state managed with typed `useState`
- [ ] UI is a pure function of state; events update state only
- [ ] Updates immutable; derived values computed, not stored
- [ ] Complex state handled by a typed, exhaustive `useReducer`
- [ ] Reducer logic unit-tested; component type-checks clean

## 🪞 Reflection

How does "UI = f(state)" change how you'd debug a wrong-looking screen? When did reaching for a reducer feel clearly better than more `useState` calls?
