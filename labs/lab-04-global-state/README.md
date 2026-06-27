# Lab 04 — Stop Prop Drilling

**Lesson:** 04 · **Goal:** share genuinely-global state via a typed Context + provider + a guarded consumer hook.

## What you do
In [`src/ThemeContext.tsx`](src/ThemeContext.tsx), implement:

- `ThemeProvider` — holds `useState<Theme>(initial)` and supplies `{ theme, setTheme }` to its subtree.
- `useTheme()` — reads the context; **throws** a helpful error if used outside a provider, and otherwise returns the now non-null value (so consumers never deal with `null`).

The tests render a deep consumer (`Layout → Sidebar → UserMenu`) that calls `useTheme()` — no theme props are drilled through the intermediate components.

```bash
npx vitest run labs/lab-04-global-state
npm run check
```

## Definition of done
- All tests pass (deep consumer, initial theme, update propagation, and the out-of-provider throw); `npm run check` clean. Edit `src/`, run the tests, submit.

## Take to the LMS notebook
Remove the drilled `theme`/`setTheme` props from your app's layout/sidebar, and note one piece of state you keep **local** and why it isn't global.
