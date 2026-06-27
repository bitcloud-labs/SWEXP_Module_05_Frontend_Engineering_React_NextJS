# Lesson 04 — Stop Prop Drilling

> **Role:** Frontend Engineer · **Competency:** Global State · **Track:** STATE · **Est. time:** 3–4 hours

---

## 🎫 Engineering Ticket

```
TICKET:      STATE-2020
TITLE:       The current user and theme are threaded through ten layers of props
PRIORITY:    P2
TYPE:        Refactor / Architecture
DESCRIPTION: Forge passes `currentUser`, `theme`, and a `setTheme` callback down
             through components that don't use them just to reach the ones that
             do — classic prop drilling. Introduce shared state for truly global
             concerns with the right tool, without turning everything into global
             state.

ACCEPTANCE CRITERIA:
  - Genuinely global state is shared without prop drilling
  - A typed Context + provider exposes the value and updater
  - Consumers read via a typed hook; misuse outside the provider is caught
  - Local state stays local — global state is used judiciously
```

## 🏢 Business Context

Some state is genuinely app-wide: who's signed in, the theme, the locale. Threading it through every intermediate component (prop drilling) couples components to data they don't use and makes refactoring painful. Shared state fixes that — but over-globalizing is its own disease, turning local concerns into spooky action at a distance. The skill is judgment: share what's truly global, keep the rest local.

## 🎯 Learning Objectives

- Recognize prop drilling and when it signals a need for shared state
- Create a typed React Context with a provider and a consumer hook
- Guard against misuse (consuming outside the provider)
- Decide deliberately between local state, Context, and a state library

## 📚 Technical Deep Dive

**The problem.** `currentUser` passed `App → Layout → Sidebar → UserMenu` where only `UserMenu` uses it. Every layer's props are polluted; inserting a component means re-threading.

**Context provides a value to a subtree** without props:

```tsx
interface ThemeContextValue { theme: Theme; setTheme: (t: Theme) => void; }
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
```

**A typed consumer hook** makes misuse a clear error rather than a silent `null`:

```tsx
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  return ctx;
}
```
Typing the context as `… | null` and narrowing in the hook means consumers get a non-null value and a helpful error if they forget the provider.

**Context isn't a performance tool.** Every consumer re-renders when the context value changes. Keep context values stable, split unrelated concerns into separate contexts, and don't pour rapidly-changing state into one big context.

**When to use what.**
- **Local state** — the default; colocate it.
- **Lift state up** — when a couple of nearby components share it.
- **Context** — genuinely global, low-frequency concerns (user, theme, locale).
- **A state library** (Redux Toolkit, Zustand, etc.) — large/complex shared state with many updates; introduce only when Context's re-render and structure costs actually bite. Don't reach for it by default.

### Common gotchas
- Globalizing local state "just in case" — adds coupling and re-renders.
- A context typed without `null` and no provider guard → confusing runtime errors.
- One mega-context for everything → unrelated components re-render together.
- Putting high-frequency state (e.g. input value) in context.

## 🧪 Hands-on Labs

Work through **`labs/lab-04-global-state.md`**. You'll remove a multi-layer prop-drill by introducing a typed `ThemeProvider` + `useTheme` hook (and a `currentUser` context), and prove the provider guard works: consuming the hook outside its provider throws the helpful error. The context/provider/hook type-check against real React types.

## 🔍 Engineering Investigation

Count the components that pass a prop without using it (the drill). After introducing Context, confirm those intermediate components no longer mention it. Then render a consumer outside the provider and record the guard error. Note one piece of state you deliberately kept local.

## 🤖 AI Engineering Exercise

Ask an AI to "share this state globally." **Verify** it types the context (including the missing-provider case), guards the consumer hook, and doesn't globalize state that should stay local. **Log** where the AI over-globalized or skipped the guard.

## 📝 Assignment

Submit: the de-drilled tree, the typed Context + provider + guarded hook, evidence the intermediate components no longer thread the prop, the provider-guard error, and a short rationale for what you made global vs kept local.

## 🚀 Stretch Goal

Split a combined context into two (e.g. `theme` vs `user`) and explain the re-render benefit. Optionally compare your Context approach to a minimal Zustand store and note the trade-offs.

## ✅ Definition of Done

- [ ] Prop drilling removed for genuinely global state
- [ ] Typed Context + provider + guarded consumer hook
- [ ] Misuse outside the provider is caught
- [ ] Local state kept local; choice justified
- [ ] Type-checks clean

## 🪞 Reflection

How did you decide what counted as "global"? Where would reaching for a state library be premature, and what signal would tell you it's time?
