/**
 * Lab 11 — Build an accessible product. See README.md.
 * Pure focus-trap math (testable) + a semantic, accessible control to replace a
 * <div onClick>. No `any`, no `as`.
 */
import type { ButtonHTMLAttributes } from 'react';

/**
 * Pure focus-trap math: given the current focused index and the count of focusable
 * elements, where does Tab / Shift+Tab go? Wraps at BOTH ends so focus never leaves
 * the trapped set. Returns -1 when there is nothing to focus.
 */
export function nextFocusIndex(current: number, count: number, shift: boolean): number {
  // TODO: if count <= 0 return -1;
  //       shift ? (current - 1 + count) % count : (current + 1) % count
  return -1;
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name for the icon-only control (required — an icon alone isn't perceivable). */
  label: string;
}

/**
 * A real <button> (focusable, keyboard-operable) with an accessible name.
 * Render <button type="button" aria-label={label} {...rest}>{children}</button>.
 * (Replaces the <div onClick> anti-pattern.)
 */
export function IconButton({ label, children, ...rest }: IconButtonProps) {
  // TODO: return the accessible <button> described above.
  return null;
}
