/**
 * Lab 06 — the interactive client leaf. See README.md.
 * In the app this carries 'use client'; here it's the small controlled component
 * the server page hands data to. Controlled <select>: its value comes from props,
 * changes call onChange. No `any`, no `as`.
 */
export type Status = 'all' | 'placed' | 'paid' | 'shipped';

const ALL_STATUSES: Status[] = ['all', 'placed', 'paid', 'shipped'];

/** Narrow a raw <select> string back to a Status without `as` (boundary guard). */
export function toStatus(raw: string): Status | null {
  // TODO: return raw as a Status if it is one of ALL_STATUSES, else null.
  return null;
}

export interface StatusFilterProps {
  value: Status;
  options: Status[];
  onChange: (next: Status) => void;
}

/**
 * A controlled <select>: render one <option> per status (option value & text are the
 * status), the select's value is `value`, and changing it narrows the raw string with
 * `toStatus` and calls onChange with the chosen status.
 */
export function StatusFilter({ value, options, onChange }: StatusFilterProps) {
  // TODO: <select aria-label="Filter by status" value={value}
  //         onChange={(e) => { const s = toStatus(e.target.value); if (s) onChange(s); }}>
  //         {options.map((o) => <option key={o} value={o}>{o}</option>)}
  //       </select>
  return null;
}
