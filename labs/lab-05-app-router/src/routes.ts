/**
 * Lab 05 — Build the application shell. See README.md.
 *
 * The App Router file conventions (layout.tsx / page.tsx / loading.tsx / [id]) live
 * in your real `forge-frontend` app — build & investigate them there. The autogradable
 * core here is the typed routing LOGIC the shell depends on: parsing a dynamic
 * `[id]` param, the nav model, and the "which link is active" decision.
 * No `any`, no `as`.
 */

/** The params an App Router dynamic segment receives, e.g. /orders/[id]. */
export interface OrderRouteParams {
  id: string;
}

/**
 * Parse a dynamic route's params into a typed, validated value, or null if invalid.
 * A valid order id is a non-empty string (after trimming).
 */
export function parseOrderParams(params: OrderRouteParams): { id: string } | null {
  // TODO: trim params.id; if empty, return null; else return { id: trimmed }.
  return null;
}

export interface NavItem {
  href: string;
  label: string;
}

/** The shared shell's primary navigation (given). */
export const NAV: NavItem[] = [
  { href: '/', label: 'Dashboard' },
  { href: '/orders', label: 'Orders' },
  { href: '/settings', label: 'Settings' },
];

/**
 * Is `item` the active nav link for the current `pathname`?
 * - The Dashboard ('/') is active ONLY on exactly '/'.
 * - Any other item is active when the pathname equals its href OR is nested under it
 *   (e.g. '/orders/o-1' activates the '/orders' link).
 */
export function isActive(item: NavItem, pathname: string): boolean {
  // TODO: handle the '/' exact-match case, then equals-or-startsWith `${href}/`.
  return false;
}
