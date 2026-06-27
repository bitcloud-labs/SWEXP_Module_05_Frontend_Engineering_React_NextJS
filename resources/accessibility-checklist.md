# Accessibility Checklist

## Semantic HTML first
The right element gives behavior + semantics for free. **First rule of ARIA: don't use ARIA if a native element does the job.**
- `<button>` for actions (focusable, Enter/Space, role — all free); never `<div onClick>`.
- `<a href>` for navigation; `<nav>`, `<main>`, `<ul>/<li>`, headings in order.
- `<label htmlFor>` for every input; `alt` for images (empty `alt=""` for decorative).

## Keyboard operability
- Everything doable with a mouse works with a keyboard.
- Logical tab order (follow DOM order; avoid positive `tabindex`).
- Enter/Space activate; Escape closes.
- **Never remove focus outlines** without a visible replacement.

## Focus management (modals/menus)
- Move focus into the dialog on open.
- **Trap** Tab/Shift+Tab inside while open (wrap at both ends).
- **Restore** focus to the trigger on close.
- `role="dialog"`, `aria-modal="true"`, an accessible name.

## Perceivable names, roles, state
- Dynamic updates announced via `aria-live` / `role="alert"`.
- Toggles expose `aria-pressed`/`aria-expanded`.
- Don't rely on color alone; text contrast ≥ 4.5:1 (WCAG AA).

## ARIA fills gaps only
For custom widgets with no native element, ARIA supplies the missing role/state. Wrong/redundant ARIA is worse than none.

## Testing
- Tab through the whole flow with **no mouse** (catches most issues).
- Run axe/Lighthouse (mechanical checks — ~⅓ of issues).
- Try a screen reader for key flows.

## Common failures
- `<div onClick>` buttons; removed focus outlines.
- Modal that doesn't trap/restore focus.
- Missing labels/alt; color-only signals; low contrast.
