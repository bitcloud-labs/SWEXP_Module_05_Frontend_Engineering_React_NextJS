# Lesson 11 — Build an Accessible Product

> **Role:** Frontend Engineer · **Competency:** Accessibility · **Track:** A11Y · **Est. time:** 4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      A11Y-5010
TITLE:       Forge is unusable with a keyboard or screen reader
PRIORITY:    P1 — accessibility is a requirement, not a nice-to-have
TYPE:        Quality / Compliance
DESCRIPTION: Forge uses <div onClick> as buttons, has no focus management in its
             modal, missing labels and alt text, and poor contrast. Make the
             product accessible: semantic HTML, correct ARIA only where needed,
             keyboard operability, managed focus, and announced state changes.

ACCEPTANCE CRITERIA:
  - Semantic HTML is used; ARIA only fills genuine gaps
  - Every interactive element is keyboard-operable with visible focus
  - Focus is managed for modals/menus (trap, restore on close)
  - Names, roles, and state changes are perceivable to assistive tech
```

## 🏢 Business Context

Accessibility is a requirement — legally in many contexts, and ethically always: a product that excludes keyboard and screen-reader users is broken for those users, full stop. It also overlaps heavily with general quality (semantic structure, clear focus, perceivable state) and SEO. Most accessibility comes free from using the right HTML element; the rest is keyboard operability, focus management, and making state changes perceivable. Retrofitting is painful, so build it in.

## 🎯 Learning Objectives

- Use semantic HTML; apply ARIA only to fill real gaps
- Make every interactive element keyboard-operable with a visible focus indicator
- Manage focus for modals/menus (trap while open, restore on close)
- Ensure names, roles, and state changes are perceivable to assistive tech

## 📚 Technical Deep Dive

**Semantic HTML first.** The right element gives you behavior and semantics for free:

```tsx
<button onClick={save}>Save</button>          // focusable, Enter/Space, role=button — all free
// NOT: <div onClick={save}>Save</div>          // not focusable, no keyboard, no role
```
Use `<button>`, `<a href>`, `<nav>`, `<main>`, `<ul>/<li>`, `<label>`, headings in order. **The first rule of ARIA is: don't use ARIA if a native element does the job.**

**ARIA fills gaps, doesn't replace semantics.** For custom widgets that have no native element, ARIA supplies the missing role/state: `role`, `aria-label`, `aria-expanded`, `aria-describedby`, `aria-live`. Wrong or redundant ARIA is worse than none.

**Keyboard operability.** Everything you can do with a mouse must work with a keyboard: logical tab order (don't fight the DOM order or scatter `tabindex` values), Enter/Space activation (free with `<button>`), Escape to close. Never remove focus outlines without replacing them — a **visible focus indicator** is required.

**Focus management.** For modals/menus: move focus into the dialog on open, **trap** it inside while open, and **restore** focus to the trigger on close. A focus trap is a small, testable piece of logic (compute the focusable elements, wrap Tab/Shift+Tab at the ends):

```ts
function nextFocusIndex(current: number, count: number, shift: boolean): number {
  return shift ? (current - 1 + count) % count : (current + 1) % count;  // wraps at both ends
}
```

**Perceivable names, roles, state.** Inputs need `<label htmlFor>` (or `aria-label`); images need `alt`; dynamic updates use `aria-live`/`role="alert"` so they're announced; toggles expose `aria-pressed`/`aria-expanded`. Contrast must meet WCAG AA (4.5:1 for text).

**Testing.** Tab through the whole flow with no mouse; run an automated audit (axe/Lighthouse) for the mechanical checks; ideally try a screen reader. Automated tools catch ~a third of issues — keyboard testing catches most of the rest.

### Common gotchas
- `<div onClick>` instead of `<button>` (no keyboard, no role, not focusable).
- Removing focus outlines for looks (strands keyboard users).
- A modal that doesn't trap or restore focus (focus lost behind it).
- ARIA bolted onto custom widgets incorrectly, or used where native HTML would do.
- Missing labels/alt; color as the only signal; contrast below AA.

## 🧪 Hands-on Labs

Work through **`labs/lab-11-a11y.md`**. You'll fix `<div onClick>` buttons, add labels/alt, make the Forge modal trap and restore focus, and announce a status change with `aria-live`. The focus-trap wrap logic is extracted and unit-tested in Node, and the accessible components (with their ARIA prop contracts) type-check against real React types.

## 🔍 Engineering Investigation

Operate the current Forge flow with the keyboard only and a screen reader if possible; log every place you get stuck (unfocusable control, lost focus, silent state change, missing name). Fix each, then re-test and run an automated audit. Record the before/after issue count and which fixes required real keyboard testing (not just the audit).

## 🤖 AI Engineering Exercise

Ask an AI to "make this component accessible." **Verify** it prefers semantic HTML over ARIA, keeps keyboard operability and visible focus, and manages focus for any modal. **Log** where it added redundant/incorrect ARIA or used a `<div>` button, and your fix.

## 📝 Assignment

Submit: the semantic/keyboard-operable components, the modal with focus trap + restore (and passing Node tests of the trap logic), an `aria-live` status announcement, an automated-audit before/after, and a note on an issue only manual keyboard testing caught.

## 🚀 Stretch Goal

Add a "skip to content" link and a roving-tabindex pattern for a toolbar/menu, and explain when roving tabindex beats individual tab stops.

## ✅ Definition of Done

- [ ] Semantic HTML used; ARIA only where it fills a real gap
- [ ] All interactive elements keyboard-operable with visible focus
- [ ] Modal/menu focus trapped and restored
- [ ] Names, roles, and state changes perceivable; contrast meets AA
- [ ] Focus-trap logic unit-tested; components type-check clean

## 🪞 Reflection

What broke first when you used only the keyboard? How does "semantic HTML first, ARIA to fill gaps" change how you'd build a custom widget?
