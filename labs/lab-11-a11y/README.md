# Lab 11 — Build an Accessible Product

**Lesson:** 11 · **Goal:** semantic, keyboard-operable controls + the focus-trap math behind a modal.

> The full modal (trap + restore focus, `role="dialog"`, Escape-to-close, `aria-live` status) and the
> automated audit are done in your running app (LMS section below). Here you autograde the **focus-trap math**
> and the **semantic control** that replaces a `<div onClick>`.

## What you do
In [`src/IconButton.tsx`](src/IconButton.tsx), implement:

- `nextFocusIndex(current, count, shift)` — pure: Tab advances, Shift+Tab retreats, **wraps at both ends**; returns `-1` when `count <= 0`.
- `IconButton({ label, children, ...rest })` — a real `<button type="button" aria-label={label} {...rest}>` so it's focusable, keyboard-operable, and has an accessible name (an icon alone isn't perceivable).

```bash
npx vitest run labs/lab-11-a11y
npm run check
```

## Definition of done
- All tests pass (wrap-at-both-ends math + accessible-name/keyboard button); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Build the modal: move focus in on open, trap Tab/Shift+Tab with `nextFocusIndex`, restore focus to the trigger
on close, add `role="dialog"`/`aria-modal`/an accessible name/Escape, announce status with `aria-live`; capture
the automated-audit before/after and one issue only manual keyboard testing caught.
