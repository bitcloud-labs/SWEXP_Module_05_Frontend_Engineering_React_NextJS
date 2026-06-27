# Hooks & Effects Reference

## useEffect = synchronize with the outside world
```tsx
useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);   // cleanup: before re-run & on unmount
}, []);                              // [] = once on mount
```

## The dependency array is a contract
List every reactive value the effect reads. Miss one → stale; too many → over-runs.
```tsx
useEffect(() => { load(query); }, [query]);
```

## Always clean up
```tsx
useEffect(() => {
  const ctrl = new AbortController();
  fetch(url, { signal: ctrl.signal }).then(/* … */);
  return () => ctrl.abort();        // cancel in-flight on change/unmount
}, [url]);
```
Listeners, intervals, subscriptions, fetches — anything you start, you stop.

## You often DON'T need an effect
- Transforming data for render → derive during render.
- Responding to a user event → do it in the handler.
- Effects are for external systems (network, DOM APIs, subscriptions), not general "after X changed" logic.

## Custom hooks (reuse stateful/effect logic)
```tsx
function useDebouncedValue<T>(value: T, delay: number): T {
  const [v, setV] = useState(value);
  useEffect(() => { const id = setTimeout(() => setV(value), delay); return () => clearTimeout(id); }, [value, delay]);
  return v;
}
```
Keep the pure decision logic separate so it's unit-testable in Node.

## useRef (escape hatch)
A mutable box that doesn't trigger renders — DOM nodes (focus), or values you don't render. Use sparingly.

## Gotchas
- Missing deps / empty `[]` when the effect reads changing values.
- No cleanup → leaks & fetch races.
- An effect that sets state it depends on → infinite loop.
