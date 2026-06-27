/**
 * Lab 06 — Choose the rendering boundary. See README.md.
 * Encode the server-vs-client DECISION as data so it can be reasoned about (and tested).
 * No `any`, no `as`.
 */
export type RenderLocation = 'server' | 'client';

export interface Concern {
  /** Does this piece read data directly (DB / fetch on the server)? */
  needsData: boolean;
  /** Does it use interactivity / state / browser-only APIs (useState, onClick, window)? */
  needsInteractivity: boolean;
}

/**
 * Decide where a concern should render:
 * - If it needs interactivity / browser APIs → 'client' (it can't run on the server).
 * - Otherwise (data-only or static) → 'server' (keep it off the client bundle by default).
 * Interactivity wins when both are true: it must be a client leaf that receives data as props.
 */
export function renderLocation(concern: Concern): RenderLocation {
  // TODO: return 'client' when needsInteractivity, else 'server'.
  return 'server';
}
