import { createHash, randomUUID } from 'node:crypto';
import { Pool } from 'pg';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { createClient } from '@supabase/supabase-js';

const dbUrl = process.env.SUPABASE_DB_URL;
const projectUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const testPassword = process.env.SEED_TEST_PASSWORD;
if (!dbUrl || !projectUrl || !serviceRoleKey || !testPassword) {
  throw new Error('Set the guarded development database and test-account variables in .env.dev.');
}

const pool = new Pool({ connectionString: dbUrl, max: 15, ssl: { rejectUnauthorized: false } });
const admin = createClient(projectUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});
const createdUserIds: string[] = [];
const consentTokenHashes: string[] = [];
const submissionIds: string[] = [];

async function addTemporaryLearner(): Promise<string> {
  const email = `test-only-${randomUUID()}@example.test`;
  const created = await admin.auth.admin.createUser({
    email,
    password: testPassword,
    email_confirm: true,
    user_metadata: { display_name: 'TEST ONLY concurrency learner' },
  });
  if (created.error || !created.data.user)
    throw new Error('Could not create a concurrency test learner.');
  const id = created.data.user.id;
  createdUserIds.push(id);
  const learner = await admin.from('learners').insert({
    id,
    display_name: 'TEST ONLY concurrency learner',
    grade: 10,
    age_group: '13 to 17',
    consent_status: 'Pending',
  });
  if (learner.error) throw new Error('Could not create a concurrency test learner row.');
  return id;
}

async function runConcurrent<T>(
  tasks: Array<() => Promise<T>>,
): Promise<PromiseSettledResult<T>[]> {
  return Promise.allSettled(tasks.map((task) => task()));
}

describe('hosted database concurrency limits', () => {
  let nalediId = '';
  let linearTopicId = '';
  let cellsTopicId = '';

  beforeAll(async () => {
    const learners = await pool.query<{ id: string; email: string }>(
      `select l.id, u.email from public.learners l join auth.users u on u.id=l.id
       where u.email in ('naledi.k@example.com','sipho.d@example.com','thando.m@example.com')`,
    );
    nalediId = learners.rows.find((row) => row.email === 'naledi.k@example.com')?.id ?? '';
    const topics = await pool.query<{ id: string; title: string }>(
      `select id,title from public.topics where title in
       ('TEST ONLY Solving linear equations','TEST ONLY Cells: structure and function')`,
    );
    linearTopicId =
      topics.rows.find((row) => row.title === 'TEST ONLY Solving linear equations')?.id ?? '';
    cellsTopicId =
      topics.rows.find((row) => row.title === 'TEST ONLY Cells: structure and function')?.id ?? '';
    expect(nalediId && linearTopicId && cellsTopicId).toBeTruthy();
  });

  afterAll(async () => {
    if (consentTokenHashes.length > 0) {
      await pool.query('delete from public.consent_requests where token_hash = any($1::text[])', [
        consentTokenHashes,
      ]);
    }
    if (submissionIds.length > 0) {
      await pool.query('delete from public.quiz_attempts where submission_id = any($1::uuid[])', [
        submissionIds,
      ]);
    }
    await pool.query("delete from public.goals where title like 'TEST ONLY concurrency %'");
    for (const id of createdUserIds) {
      await admin.auth.admin.deleteUser(id);
    }
    await pool.end();
  });

  it('T-BR2-11 allows exactly three same-day consent requests for one learner', async () => {
    const tokenHashes = Array.from({ length: 6 }, () =>
      createHash('sha256').update(randomUUID()).digest('hex'),
    );
    consentTokenHashes.push(...tokenHashes);
    const guardianEmails = Array.from(
      { length: 6 },
      (_, index) => `test-only-${randomUUID()}-${index}@example.test`,
    );
    const outcomes = await runConcurrent(
      tokenHashes.map(
        (tokenHash, index) => async () =>
          pool.query(
            `insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
         values($1,'TEST ONLY concurrency guardian',$2,$3)`,
            [nalediId, guardianEmails[index], tokenHash],
          ),
      ),
    );
    const succeeded = outcomes.filter((result) => result.status === 'fulfilled');
    expect(succeeded).toHaveLength(3);
    expect(outcomes.filter((result) => result.status === 'rejected')).toHaveLength(3);
  });

  it('T-BR9-9 allows exactly two more active goals when three already exist', async () => {
    const setup = await pool.query(
      `insert into public.goals(learner_id,topic_id,title,target_score,target_date)
       values ($1,$2,'TEST ONLY concurrency setup 1',90,current_date+30),
              ($1,$2,'TEST ONLY concurrency setup 2',100,current_date+30)`,
      [nalediId, linearTopicId],
    );
    expect(setup.rowCount).toBe(2);
    const outcomes = await runConcurrent(
      Array.from(
        { length: 8 },
        (_, index) => async () =>
          pool.query(
            `insert into public.goals(learner_id,topic_id,title,target_score,target_date)
         values($1,$2,$3,90,current_date+30)`,
            [nalediId, linearTopicId, `TEST ONLY concurrency goal ${index}`],
          ),
      ),
    );
    expect(outcomes.filter((result) => result.status === 'fulfilled')).toHaveLength(2);
    expect(outcomes.filter((result) => result.status === 'rejected')).toHaveLength(6);
  });

  it('T-BR16-3 allows exactly twenty of twenty-five concurrent quiz attempts', async () => {
    const attemptIds = Array.from({ length: 25 }, () => randomUUID());
    submissionIds.push(...attemptIds);
    const outcomes = await runConcurrent(
      attemptIds.map(
        (submissionId) => async () =>
          pool.query(
            `insert into public.quiz_attempts(submission_id,learner_id,topic_id,score,correct_count)
         values($1,$2,$3,80,8)`,
            [submissionId, nalediId, cellsTopicId],
          ),
      ),
    );
    const succeeded = outcomes.filter((result) => result.status === 'fulfilled');
    const rejectedCodes = outcomes
      .filter((result): result is PromiseRejectedResult => result.status === 'rejected')
      .map((result) => result.reason?.code ?? result.reason?.name ?? 'unknown');
    expect(succeeded, `Rejected PostgreSQL codes: ${rejectedCodes.join(', ')}`).toHaveLength(20);
    expect(outcomes.filter((result) => result.status === 'rejected')).toHaveLength(5);
  });

  it('T-BR19-3 allows exactly three concurrent requests across six learners for one guardian', async () => {
    const otherLearners = await Promise.all(Array.from({ length: 3 }, () => addTemporaryLearner()));
    const existingLearners = await pool.query<{ id: string }>(
      `select id from public.learners where id = any($1::uuid[])`,
      [[nalediId, ...otherLearners]],
    );
    expect(existingLearners.rows).toHaveLength(4);
    const siphoId = (
      await pool.query<{ id: string }>(
        `select id from auth.users where email='sipho.d@example.com'`,
      )
    ).rows[0]?.id;
    const thandoId = (
      await pool.query<{ id: string }>(
        `select id from auth.users where email='thando.m@example.com'`,
      )
    ).rows[0]?.id;
    const learnerIds = [nalediId, siphoId, thandoId, ...otherLearners];
    const hashes = learnerIds.map(() => createHash('sha256').update(randomUUID()).digest('hex'));
    consentTokenHashes.push(...hashes);
    const guardianEmail = `test-only-shared-${randomUUID()}@example.test`;
    const outcomes = await runConcurrent(
      learnerIds.map(
        (learnerId, index) => async () =>
          pool.query(
            `insert into public.consent_requests(learner_id,guardian_name,guardian_email,token_hash)
         values($1,'TEST ONLY shared guardian',$2,$3)`,
            [learnerId, guardianEmail, hashes[index]],
          ),
      ),
    );
    expect(outcomes.filter((result) => result.status === 'fulfilled')).toHaveLength(3);
    expect(outcomes.filter((result) => result.status === 'rejected')).toHaveLength(3);
  });
});
