# Lesson 03 — Coordinate Browser Behavior

> **Role:** Frontend Engineer · **Competency:** Hooks & Effects · **Track:** STATE · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      STATE-2010
TITLE:       Forge needs to talk to the outside world without leaking or tearing
PRIORITY:    P1
TYPE:        Feature / Bug
DESCRIPTION: The dashboard must sync with things outside React — fetch data on
             mount, subscribe to a live updates channel, read/write localStorage,
             respond to window resize. The first attempt leaks listeners and fires
             effects on every keystroke. Use effects correctly, with cleanup and
             accurate dependencies, and extract reusable logic into custom hooks.

ACCEPTANCE CRITERIA:
  - Side effects run in useEffect with correct dependency arrays
  - Every subscription/listener is cleaned up in the effect's return
  - Effects don't over-run (no missing/extra dependencies)
  - Reusable effect logic is extracted into typed custom hooks
```

## 🏢 Business Context

A real frontend is never self-contained — it fetches, subscribes, persists, and reacts to the browser. These *side effects* live outside React's render model, and getting them wrong is a top source of production bugs: memory leaks from un-removed listeners, duplicate network calls, stale data, the UI tearing when an effect races. Effects done right — with cleanup and honest dependencies — are what make an interactive product stable. (You diagnosed some of these symptoms in Module 03; now you prevent them.)

## 🎯 Learning Objectives

- Run side effects with `useEffect` and accurate dependency arrays
- Clean up subscriptions/listeners/timers in the effect's return function
- Avoid over- and under-running effects (the dependency rules)
- Extract reusable effect logic into typed custom hooks

## 📚 Technical Deep Dive

**`useEffect` synchronizes with the outside world** after render:

```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);   // cleanup runs before re-run and on unmount
}, []);                              // [] = run once on mount
```

**The dependency array is a contract.** It lists every reactive value the effect reads. Miss one → stale values; add too much → the effect re-runs needlessly.

```tsx
useEffect(() => { load(query); }, [query]);   // re-run when query changes
```

**Cleanup prevents leaks and races.** Anything you start, you stop:

```tsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch(`/api/orders?q=${query}`, { signal: ctrl.signal }).then(/* … */);
  return () => ctrl.abort();        // cancel the in-flight request on change/unmount
}, [query]);
```

**You often don't need an effect.** Don't use effects to transform data for rendering (derive during render) or to respond to user events (do it in the handler). Effects are for *synchronizing with external systems*, not for general "after something changed" logic.

**Custom hooks** extract reusable stateful/effect logic. A hook is a function starting with `use` that calls other hooks:

```tsx
function useLocalStorage<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => read(key) ?? initial);
  useEffect(() => { write(key, value); }, [key, value]);
  return [value, setValue] as const;
}
```
The pure parts (read/write/serialize) are testable in isolation.

**Refs (`useRef`)** are the sanctioned escape hatch to a DOM node or a mutable value that shouldn't trigger renders — use sparingly (e.g. focus management, Lesson 11).

### Common gotchas
- Missing dependencies (stale closures) or an empty `[]` when the effect reads changing values.
- No cleanup → leaked listeners/intervals and fetch races.
- Using an effect to derive render data or handle a click (belongs in render/handler).
- An effect that sets state it also depends on → infinite loop.

## 🧪 Hands-on Labs

Work through **`labs/lab-03-effects.md`**. You'll fix a component that leaks a resize listener and refetches on every keystroke, add proper cleanup and dependencies, and extract a typed `useDebouncedValue` (and/or `useLocalStorage`) custom hook. The hook's pure logic is unit-tested in Node and the component type-checks against real React types.

## 🔍 Engineering Investigation

Reproduce the leak: mount/unmount the component repeatedly and observe listeners accumulating (or a fetch firing per keystroke). Add cleanup/dependencies and confirm it's fixed. Record the before/after and explain what the cleanup function prevented.

## 🤖 AI Engineering Exercise

Ask an AI to "fetch data in this component." **Verify** it includes cleanup (AbortController), correct dependencies, and doesn't use an effect where a handler/derivation belongs. **Log** the missing cleanup or wrong deps the AI produced and your fix.

## 📝 Assignment

Submit: the corrected effects (cleanup + accurate deps), the extracted typed custom hook with passing Node tests of its pure logic, evidence of the leak before and its absence after, and a note on one place you removed an unnecessary effect.

## 🚀 Stretch Goal

Write a `useMediaQuery` hook that subscribes to a `matchMedia` change event and cleans up. You'll reuse it for responsive work in Lesson 10.

## ✅ Definition of Done

- [ ] Effects use `useEffect` with correct dependency arrays
- [ ] Every subscription/listener/timer/fetch is cleaned up
- [ ] No unnecessary effects (derivation/handlers used where appropriate)
- [ ] Reusable logic extracted into a typed custom hook (logic unit-tested)
- [ ] Component type-checks clean

## 🪞 Reflection

Where had a missing cleanup or wrong dependency bitten you (or could)? How do you now decide "does this even need an effect?"
