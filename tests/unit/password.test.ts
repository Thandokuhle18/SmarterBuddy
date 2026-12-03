import { describe, expect, it } from 'vitest';
import { isValidPassword } from '../../src/lib/rules/password';

describe('password rule', () => {
  it('accepts a password of at least eight characters with a number', () => {
    expect(isValidPassword('abcdefg1')).toBe(true);
  });
  it('rejects passwords with no number or fewer than eight characters', () => {
    expect(isValidPassword('abcdefgh')).toBe(false);
    expect(isValidPassword('abc1')).toBe(false);
  });
});
