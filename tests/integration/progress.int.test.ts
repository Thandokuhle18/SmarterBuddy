import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = process.env.SUPABASE_URL;
const key = process.env.VITE_SUPABASE_ANON_KEY;
const password = process.env.SEED_TEST_PASSWORD;
if (!url || !key || !password)
  throw new Error('Set the guarded project demo account variables in .env.dev.');
const learner: SupabaseClient = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function relationTitle(value: unknown) {
  const relation = Array.isArray(value) ? value[0] : value;
  return (relation as { title?: string } | null)?.title;
}

describe('learner progress on the guarded development project', () => {
  beforeAll(async () => {
    const result = await learner.auth.signInWithPassword({
      email: 'naledi.k@example.com',
      password,
    });
    if (result.error) throw new Error('Could not sign in the TEST ONLY learner.');
  });
  afterAll(async () => {
    await learner.auth.signOut();
  });

  it('shows the latest and previous topic scores and lesson completion date', async () => {
    const attempts = await learner
      .from('quiz_attempts')
      .select('score,created_at,topics!inner(title)')
      .order('created_at', { ascending: false });
    expect(attempts.error).toBeNull();
    const linear =
      attempts.data?.filter(
        (row) => relationTitle(row.topics) === 'TEST ONLY Solving linear equations',
      ) ?? [];
    expect(linear.map((row) => row.score)).toEqual([70, 50]);
    const completed = await learner
      .from('lesson_completions')
      .select('completed_at,lessons!inner(title)');
    expect(completed.error).toBeNull();
    expect(
      completed.data?.some(
        (row) =>
          relationTitle(row.lessons) === 'TEST ONLY Solving linear equations' &&
          row.completed_at.startsWith('2026-10-14'),
      ),
    ).toBe(true);
  });
});
