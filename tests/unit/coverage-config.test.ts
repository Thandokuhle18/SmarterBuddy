import { describe, expect, it } from 'vitest';
import config from '../../vitest.config';

describe('coverage configuration', () => {
  it('scopes 90% coverage thresholds to business rules and shared edge-function helpers', () => {
    const coverage = config.test?.coverage;
    expect(coverage?.include).toEqual([
      'src/lib/rules/**/*.{ts,tsx}',
      'supabase/functions/_shared/**/*.ts',
    ]);
    expect(coverage?.exclude).toContain('src/types/database.ts');
    expect(coverage?.thresholds).toEqual({
      lines: 90,
      functions: 90,
      branches: 90,
      statements: 90,
    });
  });
});
