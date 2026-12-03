import { describe, expect, it } from 'vitest';
import config from '../../vitest.config';

describe('coverage configuration', () => {
  it('includes application source and excludes generated database types', () => {
    const coverage = config.test?.coverage;
    expect(coverage?.include).toContain('src/**/*.{ts,tsx}');
    expect(coverage?.exclude).toContain('src/types/database.ts');
    expect(coverage?.thresholds).toEqual({
      lines: 90,
      functions: 90,
      branches: 90,
      statements: 90,
    });
  });
});
