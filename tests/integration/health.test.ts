import { describe, expect, it } from 'vitest';
import { supabase } from '../../src/lib/supabase';

describe('hosted development project connection', () => {
  it('T-SETUP-3 connects to the configured Supabase project', async () => {
    const { error } = await supabase.from('topics').select('id').limit(0);
    expect(error?.message ?? '').not.toMatch(/fetch failed|network error/i);
  });
});
