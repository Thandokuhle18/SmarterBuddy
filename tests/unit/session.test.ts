import { describe, expect, it, vi } from 'vitest';
import { isSessionExpired } from '../../src/lib/rules/session';

describe('session age rule', () => {
  it('expires a session older than seven days', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T12:00:00Z'));
    expect(isSessionExpired('2026-11-26T11:59:59Z')).toBe(true);
    vi.useRealTimers();
  });
  it('keeps a session younger than seven days', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T12:00:00Z'));
    expect(isSessionExpired('2026-11-26T12:00:01Z')).toBe(false);
    vi.useRealTimers();
  });
});
