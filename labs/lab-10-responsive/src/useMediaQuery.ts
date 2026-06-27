/**
 * Lab 10 — Support every user context. See README.md.
 * The pure decision is testable; the hook wraps matchMedia with subscribe + CLEANUP.
 * No `any`, no `as`.
 */
import { useEffect, useState } from 'react';

/** Pure: does a viewport of `width` px satisfy a `min-width: minWidthPx` query? */
export function matches(width: number, minWidthPx: number): boolean {
  // TODO: return width >= minWidthPx.
  return false;
}

/**
 * Subscribe to `matchMedia(query)` and return whether it currently matches.
 * Add a 'change' listener and RETURN A CLEANUP that removes it. Re-subscribe when
 * `query` changes. Initialise from the current match.
 */
export function useMediaQuery(query: string): boolean {
  const [isMatch, setIsMatch] = useState<boolean>(() => window.matchMedia(query).matches);
  // TODO: useEffect(() => {
  //   const mql = window.matchMedia(query);
  //   const onChange = (e: MediaQueryListEvent) => setIsMatch(e.matches);
  //   setIsMatch(mql.matches);
  //   mql.addEventListener('change', onChange);
  //   return () => mql.removeEventListener('change', onChange);
  // }, [query]);
  return isMatch;
}
