import { randomUUID } from 'node:crypto';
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
const other: SupabaseClient = createClient(url, key, {
  auth: { autoRefreshToken: false, persistSession: false },
});
let goalId = '';

function targetDate() {
  const date = new Date();
  date.setDate(date.getDate() + 30);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

describe('goal permissions and lifecycle on the guarded development project', () => {
  let learnerId = '';
  let topicId = '';
  let careerId = '';
  beforeAll(async () => {
    const signedIn = await learner.auth.signInWithPassword({
      email: 'naledi.k@example.com',
      password,
    });
    if (signedIn.error || !signedIn.data.user)
      throw new Error('Could not sign in the TEST ONLY learner.');
    learnerId = signedIn.data.user.id;
    const topic = await learner
      .from('topics')
      .select('id')
      .eq('title', 'TEST ONLY Solving linear equations')
      .single();
    if (topic.error) throw new Error('Could not load the TEST ONLY goal topic.');
    topicId = topic.data.id;
    const career = await learner
      .from('careers')
      .select('id')
      .eq('title', 'TEST ONLY Software Developer')
      .single();
    if (career.error) throw new Error('Could not load the TEST ONLY goal career.');
    careerId = career.data.id;
    const another = await other.auth.signInWithPassword({ email: 'sipho.d@example.com', password });
    if (another.error) throw new Error('Could not sign in the TEST ONLY second learner.');
  });
  afterAll(async () => {
    if (goalId) await pool.query('delete from public.goals where id=$1', [goalId]);
    await learner.auth.signOut();
    await other.auth.signOut();
    await pool.end();
  });

  it('creates and cancels an owned goal and hides it from another learner', async () => {
    const created = await learner
      .from('goals')
      .insert({
        learner_id: learnerId,
        topic_id: topicId,
        career_id: careerId,
        title: `TEST ONLY ${randomUUID()}`,
        target_score: 90,
        target_date: targetDate(),
      })
      .select('id,status,careers(title)')
      .single();
    expect(created.error).toBeNull();
    expect(created.data?.status).toBe('Active');
    const careerRelation: unknown = created.data?.careers;
    const linkedCareer = Array.isArray(careerRelation) ? careerRelation[0] : careerRelation;
    expect((linkedCareer as { title?: string } | null)?.title).toBe('TEST ONLY Software Developer');
    goalId = created.data!.id;
    const foreign = await other
      .from('goals')
      .update({ status: 'Cancelled' })
      .eq('id', goalId)
      .select('id');
    expect(foreign.error).toBeNull();
    expect(foreign.data).toEqual([]);
    const cancelled = await learner
      .from('goals')
      .update({ status: 'Cancelled' })
      .eq('id', goalId)
      .select('status')
      .single();
    expect(cancelled.error).toBeNull();
    expect(cancelled.data?.status).toBe('Cancelled');
  });
});
