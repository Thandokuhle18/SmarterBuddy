import { afterEach, describe, expect, it, vi } from 'vitest';
import { isRecentlyVerified } from '../../src/lib/rules/career';

describe('career verification age', () => {
  afterEach(() => vi.useRealTimers());
  it('includes the exact twelve-month boundary and rejects older dates', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T12:00:00Z'));
    expect(isRecentlyVerified('2025-12-03')).toBe(true);
    expect(isRecentlyVerified('2025-12-02')).toBe(false);
    expect(isRecentlyVerified('2026-12-03')).toBe(true);
    expect(isRecentlyVerified('not-a-date')).toBe(false);
  });
});
