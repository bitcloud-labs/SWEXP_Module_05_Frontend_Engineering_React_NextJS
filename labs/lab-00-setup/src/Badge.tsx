/**
 * Lab 00 — Toolchain & your first typed component. See README.md.
 * A declarative, typed component: its `tone` is a literal union, so a wrong
 * tone is a compile error (TS2322), not a runtime surprise.
 *
 * Implement by RENDERING from props — no `any`, no `as`.
 */
export type Tone = 'info' | 'success' | 'danger';

export interface BadgeProps {
  label: string;
  tone: Tone;
}

/**
 * Render `<span class="badge badge-<tone>">label</span>`.
 * e.g. <Badge label="Paid" tone="success" /> → <span class="badge badge-success">Paid</span>
 */
export function Badge({ label, tone }: BadgeProps) {
  // TODO: return a <span> whose className is `badge badge-${tone}` and whose text is `label`.
  return null;
}
