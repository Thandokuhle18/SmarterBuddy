import { describe, expect, it } from 'vitest';
import { calculateScore } from '../../src/lib/rules/scoring';

describe('quiz score calculation', () => {
  it.each([
    [0, 0],
    [5, 50],
    [8, 80],
    [10, 100],
  ] as const)('converts %i correct answers to %i percent', (correct, expected) => {
    expect(calculateScore(correct)).toBe(expected);
  });

  it.each([-1, 11, 1.5, Number.NaN])('rejects an invalid correct-answer count: %s', (count) => {
    expect(() => calculateScore(count)).toThrow(RangeError);
  });
});
