/**
 * Lab 03 — Coordinate browser behavior. See README.md.
 * Extract the timing decision (pure, testable) and a typed custom hook that
 * wraps it with useState/useEffect + CLEANUP. No `any`, no `as`.
 */
import { useEffect, useState } from 'react';

/**
 * Pure timing decision: commit `incoming` only once the delay has elapsed,
 * otherwise keep `current`.
 *   debounceReducer(current, incoming, msElapsed, delay)
 */
export function debounceReducer<T>(current: T, incoming: T, msElapsed: number, delay: number): T {
  // TODO: return incoming if msElapsed >= delay, else current.
  return current;
}

/**
 * Debounce a value: returns `value` only after it has stopped changing for `delay` ms.
 * Set a timeout on each change and CLEAN IT UP (clearTimeout) so rapid changes don't
 * commit early or pile up. Depend on [value, delay].
 */
export function useDebouncedValue<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState<T>(value);
  // TODO: useEffect that setTimeout(() => setDebounced(value), delay) and returns
  //       a cleanup that clearTimeout. Dependencies: [value, delay].
  return debounced;
}
