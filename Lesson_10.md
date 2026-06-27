# Lesson 10 — Support Every User Context

> **Role:** Frontend Engineer · **Competency:** Responsive Engineering · **Track:** A11Y · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      A11Y-5001
TITLE:       Forge is built for one desktop width and breaks everywhere else
PRIORITY:    P1
TYPE:        Feature / Quality
DESCRIPTION: The dashboard assumes a wide desktop viewport — it overflows on
             phones, ignores user preferences (reduced motion, color scheme), and
             has fixed pixel layouts. Make Forge responsive and adaptive: fluid,
             mobile-first layouts that respond to viewport AND user-context
             signals.

ACCEPTANCE CRITERIA:
  - Layouts are mobile-first and fluid (no horizontal overflow at any width)
  - Breakpoints/container queries adapt layout to available space
  - User preferences are respected (prefers-reduced-motion, prefers-color-scheme)
  - Responsive logic in JS is encapsulated in a tested hook
```

## 🏢 Business Context

Users arrive on phones, tablets, laptops, and large monitors, with different preferences (dark mode, reduced motion) and capabilities. A product that assumes one context excludes real users and looks broken on the device most of them actually use. Responsive engineering means designing for the smallest context first and progressively enhancing — and treating user preferences as inputs, not afterthoughts. (You saw the box-model and overflow failure modes in Module 03; here you build the responsive system that prevents them.)

## 🎯 Learning Objectives

- Build mobile-first, fluid layouts that never overflow
- Adapt layout with media queries and container queries
- Respect user-preference signals (reduced motion, color scheme)
- Encapsulate responsive JS logic in a typed, tested hook

## 📚 Technical Deep Dive

**Mobile-first.** Write the base styles for the smallest screen, then add complexity at larger widths with `min-width` queries. This keeps the simplest case the default and avoids overrides fighting each other.

```css
.grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }      /* base: phone */
@media (min-width: 48rem) { .grid { grid-template-columns: repeat(3, 1fr); } }
```

**Fluid by default.** Prefer intrinsic, flexible layout over fixed pixels: `grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr))`, `flex-wrap`, `clamp()` for fluid type/space, and `max-width` containers. Fixed widths are what overflow narrow screens.

**Container queries** adapt a component to *its container's* width, not the viewport — essential for components reused in sidebars and main areas:

```css
.card-list { container-type: inline-size; }
@container (min-width: 30rem) { .card { flex-direction: row; } }
```

**User preferences are media features too:**

```css
@media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
@media (prefers-color-scheme: dark) { :root { --bg: #0d1117; --fg: #e6edf3; } }
```
Respect them — reduced motion is an accessibility need, not a nicety.

**Responsive JS, encapsulated.** When you must branch on viewport in JS (not just CSS), wrap `matchMedia` in a hook with proper subscription and cleanup (Lesson 3):

```tsx
function useMediaQuery(query: string): boolean { /* subscribe to matchMedia, clean up */ }
const isWide = useMediaQuery('(min-width: 48rem)');
```
Prefer CSS for layout; reach for JS only when behavior (not just style) must change.

### Common gotchas
- Desktop-first with a pile of `max-width` overrides that fight each other.
- Fixed pixel widths and unbreakable content causing horizontal overflow (the Module 03 bug).
- Ignoring `prefers-reduced-motion`/`prefers-color-scheme`.
- A `useMediaQuery` that doesn't clean up its listener (leak — Lesson 3).

## 🧪 Hands-on Labs

Work through **`labs/lab-10-responsive.md`**. You'll make the Forge dashboard mobile-first and fluid (no overflow from ~320px up), adapt a reused card with a container query, honor reduced-motion and color-scheme preferences, and implement a typed `useMediaQuery` hook. The hook's pure logic is unit-tested in Node and the consuming component type-checks against real React types.

## 🔍 Engineering Investigation

Resize from ~320px to wide and find every overflow/awkward break before fixing; record each cause (fixed width, non-wrapping row, unbreakable string). After fixing, confirm no horizontal scrollbar at any width and that toggling OS reduced-motion/dark-mode changes the UI. Verify the hook cleans up its listener.

## 🤖 AI Engineering Exercise

Ask an AI to "make this responsive." **Verify** it's mobile-first (not desktop-first overrides), uses fluid/intrinsic sizing, respects user-preference media features, and that any `useMediaQuery` cleans up. **Log** where it shipped fixed widths or ignored preferences and your fix.

## 📝 Assignment

Submit: the mobile-first fluid layout (no overflow evidence across widths), a container-query adaptation, respected reduced-motion/color-scheme, and the typed `useMediaQuery` with passing Node tests of its logic.

## 🚀 Stretch Goal

Add a fluid type scale with `clamp()` and explain how it reduces the number of breakpoints you need. Optionally honor `prefers-contrast`.

## ✅ Definition of Done

- [ ] Mobile-first, fluid layout with no overflow at any width
- [ ] Media and/or container queries adapt layout to space
- [ ] Reduced-motion and color-scheme preferences respected
- [ ] Responsive JS encapsulated in a tested, cleaned-up hook
- [ ] Consuming component type-checks clean

## 🪞 Reflection

Which user context were you most at risk of ignoring? How does mobile-first change the shape of your CSS compared to desktop-first overrides?
