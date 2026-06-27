# Lab 04 — Stop Prop Drilling

**Lesson:** 04 · **Goal:** replace a multi-layer prop drill with a typed Context + provider + guarded consumer hook.

## Goal
Share genuinely-global state (theme) via Context, keep local state local, and make "used outside the provider" a clear error.

## Setup
```bash
cd /tmp/swexp-fe
cat > drill.tsx <<'TSX'
'use client';
// BEFORE: theme + setTheme threaded through layers that don't use them.
type Theme = 'light' | 'dark';
function UserMenu({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {
  return <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme: {theme}</button>;
}
function Sidebar({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {   // doesn't use them
  return <aside><UserMenu theme={theme} setTheme={setTheme} /></aside>;
}
function Layout({ theme, setTheme }: { theme: Theme; setTheme: (t: Theme) => void }) {    // doesn't use them
  return <div><Sidebar theme={theme} setTheme={setTheme} /></div>;
}
export { Layout };
TSX
echo "Introduce a ThemeContext + provider + useTheme hook; remove the drilled props."
```

## Tasks
1. **Create a typed context.** `ThemeContextValue = { theme: Theme; setTheme: (t: Theme) => void }`, `createContext<ThemeContextValue | null>(null)`.
2. **Provider** holds the `useState` and supplies the value to its subtree.
3. **Guarded consumer hook** `useTheme()` throws a helpful error if used outside the provider, and returns a non-null value (narrowed).
4. **Remove the drill:** `Layout`/`Sidebar` no longer take `theme`/`setTheme`; only `UserMenu` calls `useTheme()`.
5. **Prove the guard:** render/consume `useTheme()` outside the provider and record the thrown error (you can demonstrate this in a tiny test harness or the dev server).
6. **Judgment:** note one piece of state you keep local and why it isn't global.

## Deliverable
The typed Context + provider + guarded hook; the de-drilled tree (intermediate components no longer mention theme); evidence the guard fires outside the provider; and your local-vs-global rationale.

## Cleanup
```bash
rm -f /tmp/swexp-fe/drill.tsx
```

## Check
`../solutions/lab-04-solution.md`.
