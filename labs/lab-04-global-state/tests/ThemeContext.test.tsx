import { describe, it, expect, vi } from 'vitest';
import { render, screen, renderHook, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, useTheme } from '../src/ThemeContext';

// A consumer several layers deep — no theme props are drilled through.
function UserMenu() {
  const { theme, setTheme } = useTheme();
  return (
    <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>Theme: {theme}</button>
  );
}
function Sidebar() {
  return <UserMenu />;
}
function Layout() {
  return <Sidebar />;
}

describe('lab 04 — ThemeProvider + useTheme', () => {
  it('useTheme throws when used outside the provider', () => {
    // Silence the expected React error log for this assertion.
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useTheme())).toThrow();
    spy.mockRestore();
  });

  it('provides the theme to a deep consumer (no prop drilling)', () => {
    render(
      <ThemeProvider initial="light">
        <Layout />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'Theme: light' })).toBeInTheDocument();
  });

  it('respects the initial theme', () => {
    render(
      <ThemeProvider initial="dark">
        <UserMenu />
      </ThemeProvider>,
    );
    expect(screen.getByRole('button', { name: 'Theme: dark' })).toBeInTheDocument();
  });

  it('updates every consumer when setTheme is called', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider initial="light">
        <Layout />
      </ThemeProvider>,
    );
    await user.click(screen.getByRole('button'));
    expect(screen.getByRole('button', { name: 'Theme: dark' })).toBeInTheDocument();
  });

  it('exposes setTheme through the hook value', () => {
    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <ThemeProvider initial="light">{children}</ThemeProvider>
    );
    const { result } = renderHook(() => useTheme(), { wrapper });
    act(() => result.current.setTheme('dark'));
    expect(result.current.theme).toBe('dark');
  });
});
