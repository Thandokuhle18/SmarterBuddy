import { describe, expect, it } from 'vitest';
import { levelForScore } from '../../src/lib/rules/level';

describe('topic level thresholds', () => {
  it.each([
    [50, 'Needs practice'],
    [60, 'Developing'],
    [70, 'Developing'],
    [80, 'Strong'],
    [100, 'Strong'],
  ] as const)('%i percent maps to %s', (score, level) => expect(levelForScore(score)).toBe(level));
});
