/**
 * Lab 04 — Stop prop drilling. See README.md.
 * A typed Context + provider + a GUARDED consumer hook. Using the hook outside
 * the provider must throw (so the value the hook returns is non-null/narrowed).
 * No `any`, no `as`.
 */
import { createContext, useContext, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (t: Theme) => void;
}

// The context defaults to null so "used outside a provider" is detectable.
const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Holds the theme state and supplies it to the subtree. */
export function ThemeProvider({
  children,
  initial = 'light',
}: {
  children: ReactNode;
  initial?: Theme;
}) {
  // TODO: const [theme, setTheme] = useState<Theme>(initial)
  //       return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>
  return <>{children}</>;
}

/**
 * Guarded consumer hook. Read the context; if it's null (no provider), THROW a
 * helpful error. Otherwise return the (now non-null) value.
 */
export function useTheme(): ThemeContextValue {
  // TODO: const ctx = useContext(ThemeContext);
  //       if (!ctx) throw new Error('useTheme must be used within a ThemeProvider');
  //       return ctx;
  throw new Error('not implemented');
}
