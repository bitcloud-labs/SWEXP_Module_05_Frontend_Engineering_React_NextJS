# Lab 10 — Support Every User Context

**Lesson:** 10 · **Goal:** make the dashboard mobile-first and fluid (no overflow), adapt with a container query, honor user preferences, and build a typed `useMediaQuery`.

## Goal
Make Forge work from ~320px up, respond to user-context signals, and encapsulate responsive JS in a tested hook.

## Setup
```bash
cd /tmp/swexp-fe
cat > useMediaQuery.ts <<'TS'
// Pure decision logic is testable; the hook wraps matchMedia with subscribe/cleanup.
export function matches(width: number, minWidthPx: number): boolean { return width >= minWidthPx; }
TS
cat > grid.css <<'CSS'
/* BEFORE: fixed desktop width → overflows phones */
.grid { display: grid; grid-template-columns: 320px 320px 320px; gap: 16px; }
CSS
echo "Rewrite mobile-first + fluid; add container query + preference media; build the hook."
```

## Tasks
1. **Mobile-first + fluid.** Rewrite `.grid` so the base is a single fluid column and wider screens add columns via `min-width` queries (or `repeat(auto-fit, minmax(16rem, 1fr))`). No fixed pixel track that overflows.
2. **Container query.** Make a reused card adapt to *its container* width (`container-type: inline-size; @container (min-width: 30rem) {…}`), so it works in both sidebar and main.
3. **User preferences.** Honor `prefers-reduced-motion: reduce` (disable animation/transition) and `prefers-color-scheme: dark` (dark token values).
4. **Typed `useMediaQuery(query)`** — subscribes to `matchMedia(query)` change events and **cleans up** the listener (Lesson 3). Keep the pure `matches` decision separate for testing. Prefer CSS for layout; use the hook only when behavior must change.
5. **Verify no overflow** from ~320px to wide; confirm toggling OS reduced-motion/dark-mode changes the UI.
6. **Type-check** the hook/consumer and **unit-test** the pure decision logic in Node.

## Deliverable
The mobile-first fluid CSS (no-overflow evidence across widths); the container-query adaptation; the respected preference media; the typed `useMediaQuery` (with cleanup) and passing Node tests of its decision logic.

## Cleanup
```bash
rm -f /tmp/swexp-fe/useMediaQuery.ts /tmp/swexp-fe/grid.css
```

## Check
`../solutions/lab-10-solution.md`.
