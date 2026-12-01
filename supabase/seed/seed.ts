import { createClient } from '@supabase/supabase-js';
import { spawnSync } from 'node:child_process';

const projectGuard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (projectGuard.status !== 0) process.exit(projectGuard.status ?? 1);

const url = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const password = process.env.SEED_TEST_PASSWORD;
if (!url || !serviceRoleKey || !password) {
  throw new Error(
    'Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY and SEED_TEST_PASSWORD in .env.dev.',
  );
}

const supabase = createClient(url, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

function assertOk(error: { code?: string } | null): void {
  if (error) {
    throw new Error(
      `The development seed failed while writing a test record (database code ${error.code ?? 'unknown'}).`,
    );
  }
}

async function ensureUser(email: string, displayName: string): Promise<string> {
  const listed = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listed.error) throw new Error('Could not list development test accounts.');
  const existing = listed.data.users.find((user) => user.email?.toLowerCase() === email);
  if (existing) return existing.id;
  const created = await supabase.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { display_name: displayName },
  });
  if (created.error || !created.data.user)
    throw new Error('Could not create a development test account.');
  return created.data.user.id;
}

const nalediId = await ensureUser('naledi.k@example.com', 'Naledi K');
const siphoId = await ensureUser('sipho.d@example.com', 'Sipho D');
const thandoId = await ensureUser('thando.m@example.com', 'Thando M');

const learners = [
  {
    id: nalediId,
    display_name: 'Naledi K',
    grade: 10,
    age_group: '13 to 17',
    consent_status: 'Approved',
  },
  {
    id: siphoId,
    display_name: 'Sipho D',
    grade: 11,
    age_group: '13 to 17',
    consent_status: 'Pending',
  },
  {
    id: thandoId,
    display_name: 'Thando M',
    grade: 12,
    age_group: '18 or older',
    consent_status: 'Not needed',
  },
];
const learnerWrite = await supabase.from('learners').upsert(learners, { onConflict: 'id' });
assertOk(learnerWrite.error);

const topicRows = [
  {
    subject: 'Mathematics',
    grade: 10,
    title: 'TEST ONLY Solving linear equations',
    description: 'TEST ONLY seed topic for database and permission checks.',
    published: false,
  },
  {
    subject: 'Life Sciences',
    grade: 10,
    title: 'TEST ONLY Cells: structure and function',
    description: 'TEST ONLY seed topic for database and permission checks.',
    published: false,
  },
];
const topicWrite = await supabase
  .from('topics')
  .upsert(topicRows, { onConflict: 'subject,grade,title' })
  .select('id,subject,title');
assertOk(topicWrite.error);
const linearTopic = topicWrite.data?.find((topic) => topic.subject === 'Mathematics')?.id;
const cellsTopic = topicWrite.data?.find((topic) => topic.subject === 'Life Sciences')?.id;
if (!linearTopic || !cellsTopic) throw new Error('Could not read the development test topics.');

const unpublish = await supabase
  .from('topics')
  .update({ published: false })
  .in('id', [linearTopic, cellsTopic]);
assertOk(unpublish.error);
const lessonRows = [
  {
    topic_id: linearTopic,
    title: 'TEST ONLY Solving linear equations',
    content: 'TEST ONLY lesson content for database checks.',
    example: 'TEST ONLY worked example.',
    practice_question: 'TEST ONLY practice question?',
    practice_answer: 'TEST ONLY practice answer.',
    min_study_seconds: 30,
    published: true,
  },
  {
    topic_id: cellsTopic,
    title: 'TEST ONLY Understanding cells',
    content: 'TEST ONLY lesson content for database checks.',
    example: 'TEST ONLY worked example.',
    practice_question: 'TEST ONLY practice question?',
    practice_answer: 'TEST ONLY practice answer.',
    min_study_seconds: 30,
    published: true,
  },
];
const lessonWrite = await supabase
  .from('lessons')
  .upsert(lessonRows, { onConflict: 'topic_id' })
  .select('id,topic_id');
assertOk(lessonWrite.error);
const linearLesson = lessonWrite.data?.find((lesson) => lesson.topic_id === linearTopic)?.id;
const cellsLesson = lessonWrite.data?.find((lesson) => lesson.topic_id === cellsTopic)?.id;
if (!linearLesson || !cellsLesson) throw new Error('Could not read the development test lessons.');

for (const topicId of [linearTopic, cellsTopic]) {
  const questionDelete = await supabase.from('questions').delete().eq('topic_id', topicId);
  assertOk(questionDelete.error);
}
const questions = [linearTopic, cellsTopic].flatMap((topicId, topicIndex) =>
  Array.from({ length: 10 }, (_, index) => ({
    topic_id: topicId,
    question_text: `TEST ONLY question ${topicIndex * 10 + index + 1}`,
    option_1: 'TEST ONLY option 1',
    option_2: 'TEST ONLY option 2',
    option_3: 'TEST ONLY option 3',
    option_4: 'TEST ONLY option 4',
    correct_option: 1,
  })),
);
const questionWrite = await supabase.from('questions').insert(questions);
assertOk(questionWrite.error);
const publish = await supabase
  .from('topics')
  .update({ published: true })
  .in('id', [linearTopic, cellsTopic]);
assertOk(publish.error);

for (const learnerId of [nalediId, siphoId, thandoId]) {
  const goalsDelete = await supabase.from('goals').delete().eq('learner_id', learnerId);
  assertOk(goalsDelete.error);
  const attemptsDelete = await supabase.from('quiz_attempts').delete().eq('learner_id', learnerId);
  assertOk(attemptsDelete.error);
  const sessionsDelete = await supabase
    .from('lesson_sessions')
    .delete()
    .eq('learner_id', learnerId);
  assertOk(sessionsDelete.error);
  const completionDelete = await supabase
    .from('lesson_completions')
    .delete()
    .eq('learner_id', learnerId);
  assertOk(completionDelete.error);
  const consentDelete = await supabase
    .from('consent_requests')
    .delete()
    .eq('learner_id', learnerId);
  assertOk(consentDelete.error);
}

const oldConsentHash = 'a'.repeat(64);
const nalediConsent = await supabase.from('consent_requests').insert({
  learner_id: nalediId,
  guardian_name: 'Lerato Khumalo',
  guardian_email: 'lerato.khumalo@example.com',
  token_hash: oldConsentHash,
  created_at: '2026-10-09T10:00:00Z',
  expires_at: '2026-10-16T10:00:00Z',
  used_at: '2026-10-10T10:00:00Z',
  decision: 'Approved',
});
assertOk(nalediConsent.error);
const siphoConsent = await supabase.from('consent_requests').insert({
  learner_id: siphoId,
  guardian_name: 'Nomsa Dlamini',
  guardian_email: 'nomsa.dlamini@example.com',
  token_hash: 'b'.repeat(64),
});
assertOk(siphoConsent.error);

const completionCells = await supabase
  .from('lesson_completions')
  .upsert(
    { learner_id: nalediId, lesson_id: cellsLesson, completed_at: '2026-10-13T10:00:00Z' },
    { onConflict: 'learner_id,lesson_id' },
  );
assertOk(completionCells.error);
const completionLinear = await supabase
  .from('lesson_completions')
  .upsert(
    { learner_id: nalediId, lesson_id: linearLesson, completed_at: '2026-10-11T10:00:00Z' },
    { onConflict: 'learner_id,lesson_id' },
  );
assertOk(completionLinear.error);

const cellsAttempt = await supabase.from('quiz_attempts').insert({
  submission_id: '00000000-0000-0000-0000-000000000101',
  learner_id: nalediId,
  topic_id: cellsTopic,
  correct_count: 8,
  score: 80,
  created_at: '2026-10-15T10:00:00Z',
});
assertOk(cellsAttempt.error);
const linearFirstAttempt = await supabase.from('quiz_attempts').insert({
  submission_id: '00000000-0000-0000-0000-000000000102',
  learner_id: nalediId,
  topic_id: linearTopic,
  correct_count: 5,
  score: 50,
  created_at: '2026-10-12T10:00:00Z',
});
assertOk(linearFirstAttempt.error);
const reCompletionLinear = await supabase
  .from('lesson_completions')
  .upsert(
    { learner_id: nalediId, lesson_id: linearLesson, completed_at: '2026-10-14T10:00:00Z' },
    { onConflict: 'learner_id,lesson_id' },
  );
assertOk(reCompletionLinear.error);
const linearLatestAttempt = await supabase.from('quiz_attempts').insert({
  submission_id: '00000000-0000-0000-0000-000000000103',
  learner_id: nalediId,
  topic_id: linearTopic,
  correct_count: 7,
  score: 70,
  created_at: '2026-10-19T10:00:00Z',
});
assertOk(linearLatestAttempt.error);
const goalWrite = await supabase.from('goals').insert({
  learner_id: nalediId,
  topic_id: linearTopic,
  title: 'TEST ONLY Reach 80% in linear equations',
  target_score: 80,
  target_date: '2026-11-30',
  status: 'Active',
  created_at: '2026-10-20T10:00:00Z',
});
assertOk(goalWrite.error);

const careerRows = ['Software Developer', 'Doctor', 'Teacher', 'Engineer', 'Scientist'].map(
  (title) => ({
    title: `TEST ONLY ${title}`,
    field: 'TEST ONLY field',
    description: 'TEST ONLY career description.',
    responsibilities: 'TEST ONLY responsibilities.',
    relevant_subjects: 'TEST ONLY subjects',
    qualifications: 'TEST ONLY qualifications.',
    alternative_routes: 'TEST ONLY alternative routes.',
    source_url: 'https://example.com/test-only',
    last_verified_at: '2026-10-01',
    published: true,
  }),
);
const careerWrite = await supabase.from('careers').upsert(careerRows, { onConflict: 'title' });
assertOk(careerWrite.error);

console.log('Development TEST ONLY seed loaded.');
