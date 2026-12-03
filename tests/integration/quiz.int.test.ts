import { randomUUID } from 'node:crypto';
import { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createClient } from '@supabase/supabase-js';

const dbUrl = process.env.SUPABASE_DB_URL;
const projectUrl = process.env.SUPABASE_URL;
const anonKey = process.env.VITE_SUPABASE_ANON_KEY;
const password = process.env.SEED_TEST_PASSWORD;
const appBaseUrl = process.env.APP_BASE_URL;
if (!dbUrl || !projectUrl || !anonKey || !password || !appBaseUrl) {
  throw new Error('Set the guarded development project and demo account variables in .env.dev.');
}
const pool = new Pool({ connectionString: dbUrl, max: 4, ssl: { rejectUnauthorized: false } });
const learner = createClient(projectUrl, anonKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const submissions: string[] = [];
let topicId = '';
let lockedTopicId = '';
let questionIds: string[] = [];

async function invoke<T>(name: string, body: Record<string, unknown>) {
  const { data, error } = await learner.functions.invoke<T>(name, {
    body,
    headers: { Origin: new URL(appBaseUrl!).origin },
  });
  const message =
    error && 'context' in error && error.context instanceof Response
      ? ((
          (await error.context
            .clone()
            .json()
            .catch(() => null)) as { message?: string } | null
        )?.message ?? error.message)
      : error?.message;
  return { data, error, message };
}

describe('quiz Edge Functions on the guarded development project', () => {
  beforeAll(async () => {
    const login = await learner.auth.signInWithPassword({
      email: 'naledi.k@example.com',
      password,
    });
    if (login.error) throw new Error('Could not sign in the TEST ONLY learner.');
    const topics = await pool.query<{ id: string; title: string }>(
      `select id,title from public.topics where title in ('TEST ONLY Cells: structure and function','TEST ONLY Solving linear equations')`,
    );
    topicId =
      topics.rows.find((row) => row.title === 'TEST ONLY Cells: structure and function')?.id ?? '';
    lockedTopicId =
      topics.rows.find((row) => row.title === 'TEST ONLY Solving linear equations')?.id ?? '';
    if (!topicId || !lockedTopicId) throw new Error('Expected TEST ONLY quiz topics are missing.');
    const questions = await pool.query<{ id: string }>(
      'select id from public.questions where topic_id=$1 order by id',
      [topicId],
    );
    questionIds = questions.rows.map((row) => row.id);
    expect(questionIds).toHaveLength(10);
  });

  afterAll(async () => {
    await learner.auth.signOut();
    if (submissions.length)
      await pool.query('delete from public.quiz_attempts where submission_id=any($1::uuid[])', [
        submissions,
      ]);
    await pool.end();
  });

  it('T-US6-1/T-INT-5/T-SEC-9a returns ten randomized questions without answers', async () => {
    const { data, error } = await invoke<{
      quiz: { topicId: string; questions: Array<Record<string, unknown>> };
    }>('get-quiz', { topic_id: topicId });
    expect(error).toBeNull();
    expect(data?.quiz.questions).toHaveLength(10);
    for (const question of data?.quiz.questions ?? []) {
      expect(Object.keys(question)).not.toContain('correct_option');
      expect(question.options).toHaveLength(4);
    }
  });

  it('T-US12-2 refuses locked quizzes before returning questions', async () => {
    const { data, message } = await invoke('get-quiz', { topic_id: lockedTopicId });
    expect(data).toBeNull();
    expect(message).toContain('Study the lesson before taking this quiz.');
  });

  it('T-US6-2/T-BR14-2/T-SEC-11a saves one server-scored attempt and returns the same result on retry', async () => {
    const submissionId = randomUUID();
    submissions.push(submissionId);
    const answers = questionIds.map((question_id) => ({ question_id, selected_option: 1 }));
    const first = await invoke('submit-quiz', {
      submission_id: submissionId,
      topic_id: topicId,
      answers,
      learner_id: randomUUID(),
      score: 0,
    });
    const retry = await invoke('submit-quiz', {
      submission_id: submissionId,
      topic_id: topicId,
      answers,
    });
    expect(first.error).toBeNull();
    expect(retry.error).toBeNull();
    expect(retry.data).toEqual(first.data);
    const row = await pool.query(
      'select score,correct_count from public.quiz_attempts where submission_id=$1',
      [submissionId],
    );
    expect(row.rows).toHaveLength(1);
    expect(row.rows[0].score).toBe(100);
  });

  it('rejects incomplete and duplicate answers without saving an attempt', async () => {
    const submissionId = randomUUID();
    submissions.push(submissionId);
    const incomplete = await invoke('submit-quiz', {
      submission_id: submissionId,
      topic_id: topicId,
      answers: [],
    });
    expect(incomplete.error).toBeTruthy();
    const duplicate = questionIds.map((question_id) => ({ question_id, selected_option: 1 }));
    duplicate[1] = { ...duplicate[1]!, question_id: questionIds[0]! };
    const invalid = await invoke('submit-quiz', {
      submission_id: submissionId,
      topic_id: topicId,
      answers: duplicate,
    });
    expect(invalid.error).toBeTruthy();
    const count = await pool.query(
      'select count(*) from public.quiz_attempts where submission_id=$1',
      [submissionId],
    );
    expect(count.rows[0].count).toBe('0');
  });
});
