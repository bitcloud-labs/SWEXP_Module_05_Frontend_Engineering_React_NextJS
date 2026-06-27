# Responsive Engineering Guide

## Mobile-first
Write base styles for the smallest screen; add complexity at larger widths with `min-width` queries. The simplest case is the default; overrides don't fight each other.
```css
.grid { display: grid; gap: 1rem; grid-template-columns: 1fr; }              /* phone */
@media (min-width: 48rem) { .grid { grid-template-columns: repeat(3, 1fr); } }
```

## Fluid by default
Prefer intrinsic/flexible layout over fixed pixels:
```css
grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
font-size: clamp(1rem, 0.9rem + 1vw, 1.25rem);
```
`flex-wrap`, `max-width` containers, and `min-width: 0` (to allow shrinking) prevent overflow.

## Container queries (adapt to the container, not the viewport)
```css
.card-list { container-type: inline-size; }
@container (min-width: 30rem) { .card { flex-direction: row; } }
```
Essential for components reused in sidebars vs main columns.

## User preferences are media features
```css
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation: none !important; transition: none !important; } }
@media (prefers-color-scheme: dark) { :root { --bg: #0d1117; --fg: #e6edf3; } }
```
Respect them — reduced motion is an accessibility need.

## Responsive JS, encapsulated
Prefer CSS for layout. When *behavior* must change, wrap `matchMedia` in a hook with cleanup:
```tsx
const isWide = useMediaQuery('(min-width: 48rem)');   // subscribes + cleans up (Lesson 3)
```

## Gotchas
- Desktop-first `max-width` overrides that fight.
- Fixed pixel widths / unbreakable content → horizontal overflow.
- Ignoring reduced-motion / color-scheme; a `useMediaQuery` with no cleanup.
