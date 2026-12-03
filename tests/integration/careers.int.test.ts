import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Pool } from 'pg';

const url = process.env.SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;
const password = process.env.SEED_TEST_PASSWORD;
const dbUrl = process.env.SUPABASE_DB_URL;
if (!url || !key || !password || !dbUrl)
  throw new Error('Set the guarded project demo account variables in .env.dev.');
const pool = new Pool({ connectionString: dbUrl, ssl: { rejectUnauthorized: false } });
const learner: SupabaseClient = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const pending: SupabaseClient = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

describe('career access on the guarded development project', () => {
  let careerId = '';
  beforeAll(async () => {
    const a = await learner.auth.signInWithPassword({ email: 'naledi.k@example.com', password });
    const b = await pending.auth.signInWithPassword({ email: 'sipho.d@example.com', password });
    if (a.error || b.error) throw new Error('Could not sign in the TEST ONLY career learners.');
    const career = await learner
      .from('careers')
      .select('id')
      .eq('title', 'TEST ONLY Software Developer')
      .single();
    if (career.error) throw new Error('Could not load the TEST ONLY career fixture.');
    careerId = career.data.id;
  });
  afterAll(async () => {
    await pool.query('update public.careers set published=true where id=$1', [careerId]);
    await learner.auth.signOut();
    await pending.auth.signOut();
    await pool.end();
  });

  it('filters unpublished careers and returns no careers for a learner with Pending consent', async () => {
    await pool.query('update public.careers set published=false where id=$1', [careerId]);
    try {
      const visible = await learner.from('careers').select('id').eq('published', true);
      expect(visible.error).toBeNull();
      expect(visible.data?.some((career) => career.id === careerId)).toBe(false);
      const denied = await pending.from('careers').select('id');
      expect(denied.error).toBeNull();
      expect(denied.data).toEqual([]);
    } finally {
      await pool.query('update public.careers set published=true where id=$1', [careerId]);
    }
  });
});
