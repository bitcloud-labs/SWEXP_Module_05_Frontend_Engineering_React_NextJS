# Lab 11 — Build an Accessible Product

**Lesson:** 11 · **Goal:** fix `<div>` buttons, add labels/alt, make the modal trap and restore focus, and announce state changes — with the focus-trap logic tested.

## Goal
Make the Forge UI keyboard-operable and screen-reader-perceivable, with managed focus in the modal.

## Setup
```bash
cd /tmp/swexp-fe
cat > focusTrap.ts <<'TS'
// Pure focus-trap math: given the current focused index and count, where does Tab/Shift+Tab go?
// Wraps at both ends so focus never leaves the trapped set.
export function nextFocusIndex(current: number, count: number, shift: boolean): number {
  if (count <= 0) return -1;
  return shift ? (current - 1 + count) % count : (current + 1) % count;
}
TS
cat > Modal.tsx <<'TSX'
'use client';
// BEFORE: a <div onClick> "button", no focus management, no announced state.
export function BadDialog() {
  return (
    <div className="overlay">
      <div className="dialog">
        <div onClick={() => {}}>Close</div>   {/* not focusable, no keyboard, no role */}
      </div>
    </div>
  );
}
TSX
echo "Fix semantics, manage focus (trap + restore), announce status; type-check + test the trap logic."
```

## Tasks
1. **Semantic fixes:** replace `<div onClick>` with `<button>`; add `<label htmlFor>` to inputs, `alt` to images; keep a visible focus outline.
2. **Modal focus management:** on open, move focus into the dialog; **trap** Tab/Shift+Tab inside (using `nextFocusIndex`); on close, **restore** focus to the trigger. Add `role="dialog"`, `aria-modal="true"`, an accessible name, and Escape-to-close.
3. **Announce state:** show a status message with `role="alert"`/`aria-live` so it's announced (e.g. "Order saved").
4. **Test keyboard-only:** tab through the whole flow with no mouse; run an automated audit (axe/Lighthouse) for before/after counts.
5. **Type-check** the accessible components and **unit-test** `nextFocusIndex` in Node (wraps at both ends).

## Deliverable
The semantic/keyboard-operable components; the modal with focus trap + restore (and passing Node tests of `nextFocusIndex`); the `aria-live` status announcement; an automated-audit before/after; and a note on an issue only manual keyboard testing caught.

## Cleanup
```bash
rm -f /tmp/swexp-fe/focusTrap.ts /tmp/swexp-fe/Modal.tsx
```

## Check
`../solutions/lab-11-solution.md`.
