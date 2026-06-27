import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { debounceReducer, useDebouncedValue } from '../src/useDebouncedValue';

describe('lab 03 — debounceReducer (pure)', () => {
  it('keeps current before the delay has elapsed', () => {
    expect(debounceReducer('a', 'b', 100, 300)).toBe('a');
  });
  it('commits incoming once the delay has elapsed', () => {
    expect(debounceReducer('a', 'b', 300, 300)).toBe('b');
    expect(debounceReducer(1, 2, 500, 300)).toBe(2);
  });
});

describe('lab 03 — useDebouncedValue (hook)', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('returns the initial value immediately', () => {
    const { result } = renderHook(() => useDebouncedValue('start', 300));
    expect(result.current).toBe('start');
  });

  it('commits the new value only after the delay', () => {
    const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), {
      initialProps: { v: 'a' },
    });
    rerender({ v: 'b' });
    expect(result.current).toBe('a'); // not yet
    act(() => {
      vi.advanceTimersByTime(300);
    });
    expect(result.current).toBe('b');
  });

  it('cancels the pending commit when the value changes again (cleanup runs)', () => {
    const { result, rerender } = renderHook(({ v }) => useDebouncedValue(v, 300), {
      initialProps: { v: 'a' },
    });
    rerender({ v: 'b' });
    act(() => {
      vi.advanceTimersByTime(200);
    });
    rerender({ v: 'c' }); // resets the timer
    act(() => {
      vi.advanceTimersByTime(200);
    });
    expect(result.current).toBe('a'); // 'b' was cancelled; 'c' not yet committed
    act(() => {
      vi.advanceTimersByTime(100);
    });
    expect(result.current).toBe('c');
  });
});
