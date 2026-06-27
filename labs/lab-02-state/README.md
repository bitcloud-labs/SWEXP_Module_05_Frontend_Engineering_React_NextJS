# Lab 02 — Make the Interface Interactive

**Lesson:** 02 · **Goal:** a typed, exhaustive reducer with immutable updates, plus a derived selector.

## What you do
In [`src/dashboardState.ts`](src/dashboardState.ts), implement:

- `reducer(state, action)` — `setFilter` / `clearFilter` / `markPaid`, all **immutable** (new array, new object for the changed order). The `default` branch assigns `action` to a `never` so an unhandled action is a **compile** error.
- `visibleOrders(state)` — **derive** the visible list (`'all'` → all; else filter by status). Never store the filtered list in state.

```bash
npx vitest run labs/lab-02-state
npm run check
```

## Definition of done
- All tests pass (including the immutability assertions); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Wire this reducer into a component with `useReducer` and a controlled filter `<select>`. Show that a mutating
version fails to update the UI while the immutable one works, and record the `never` exhaustiveness error from an unhandled action.
