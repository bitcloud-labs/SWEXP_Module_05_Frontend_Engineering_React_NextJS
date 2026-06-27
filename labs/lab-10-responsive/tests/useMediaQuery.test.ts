import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { matches, useMediaQuery } from '../src/useMediaQuery';

describe('lab 10 — matches (pure)', () => {
  it('true at or above the breakpoint', () => {
    expect(matches(1024, 768)).toBe(true);
    expect(matches(768, 768)).toBe(true);
  });
  it('false below the breakpoint', () => {
    expect(matches(320, 768)).toBe(false);
  });
});

// A controllable matchMedia stub so we can flip the match and assert cleanup.
function installMatchMedia(initial: boolean) {
  let listener: ((e: MediaQueryListEvent) => void) | null = null;
  let current = initial;
  let removed = false;
  const mql = {
    get matches() {
      return current;
    },
    media: '(min-width: 768px)',
    addEventListener: (_: string, cb: (e: MediaQueryListEvent) => void) => {
      listener = cb;
    },
    removeEventListener: () => {
      removed = true;
      listener = null;
    },
  };
  vi.stubGlobal('matchMedia', () => mql);
  return {
    emit(next: boolean) {
      current = next;
      listener?.({ matches: next } as MediaQueryListEvent);
    },
    get removed() {
      return removed;
    },
  };
}

describe('lab 10 — useMediaQuery (hook)', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('initialises from the current match', () => {
    installMatchMedia(true);
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
    expect(result.current).toBe(true);
  });

  it('updates when the media query changes', () => {
    const mm = installMatchMedia(false);
    const { result } = renderHook(() => useMediaQuery('(min-width: 768px)'));
    expect(result.current).toBe(false);
    act(() => mm.emit(true));
    expect(result.current).toBe(true);
  });

  it('removes its listener on unmount (cleanup)', () => {
    const mm = installMatchMedia(false);
    const { unmount } = renderHook(() => useMediaQuery('(min-width: 768px)'));
    unmount();
    expect(mm.removed).toBe(true);
  });
});
