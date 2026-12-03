import { createClient } from 'npm:@supabase/supabase-js@2';
import { scoreQuiz, type QuizAnswer } from '../_shared/scoring.ts';
import { getCorsHeaders } from '../_shared/cors.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const lessonRequired = 'Study the lesson before taking this quiz.';
const rateLimited = "You have reached today's quiz limit. Try again tomorrow.";
const retryMessage = 'We could not submit your quiz. Try again.';
const deniedMessage = 'You do not have permission to view this information.';

Deno.serve(async (request) => {
  const cors = getCorsHeaders(request.headers.get('Origin'), Deno.env.get('APP_BASE_URL') ?? '');
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.submission_id !== 'string' ||
    !uuidPattern.test(body.submission_id) ||
    typeof body.topic_id !== 'string' ||
    !uuidPattern.test(body.topic_id) ||
    !Array.isArray(body.answers)
  ) {
    return jsonResponse(
      { message: 'Please answer the remaining questions before submitting.' },
      400,
      cors,
    );
  }
  const token = request.headers.get('Authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return jsonResponse({ message: deniedMessage }, 401, cors);
  const url = Deno.env.get('SUPABASE_URL')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
  const adminKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: authData, error: authError } = await auth.auth.getUser(token);
  if (authError || !authData.user) return jsonResponse({ message: deniedMessage }, 401, cors);
  const userId = authData.user.id;
  const admin = createClient(url, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const existing = await admin
    .from('quiz_attempts')
    .select('id,topic_id,score,correct_count,created_at')
    .eq('submission_id', body.submission_id)
    .eq('learner_id', userId)
    .maybeSingle();
  if (existing.error) return jsonResponse({ message: retryMessage }, 500, cors);
  if (existing.data) {
    if (existing.data.topic_id !== body.topic_id)
      return jsonResponse({ message: deniedMessage }, 403, cors);
    const previous = await admin
      .from('quiz_attempts')
      .select('score')
      .eq('learner_id', userId)
      .eq('topic_id', body.topic_id)
      .lt('created_at', existing.data.created_at)
      .order('created_at', { ascending: false })
      .limit(1);
    return jsonResponse(
      { attempt: existing.data, previousScore: previous.data?.[0]?.score ?? null },
      200,
      cors,
    );
  }
  const { data: learner, error: learnerError } = await admin
    .from('learners')
    .select('grade,consent_status')
    .eq('id', userId)
    .maybeSingle();
  if (learnerError || !learner || !['Approved', 'Not needed'].includes(learner.consent_status)) {
    return jsonResponse({ message: deniedMessage }, 403, cors);
  }
  const { data: topic, error: topicError } = await admin
    .from('topics')
    .select('id,subject,title,grade,published')
    .eq('id', body.topic_id)
    .maybeSingle();
  if (topicError || !topic || !topic.published || topic.grade !== learner.grade) {
    return jsonResponse(
      { message: 'This quiz is not available yet. Choose another topic.' },
      404,
      cors,
    );
  }
  const { data: unlocked, error: unlockError } = await admin.rpc('quiz_unlocked', {
    learner: userId,
    topic: topic.id,
  });
  if (unlockError) return jsonResponse({ message: retryMessage }, 500, cors);
  if (!unlocked) return jsonResponse({ message: lessonRequired }, 403, cors);
  const { data: questions, error: questionError } = await admin
    .from('questions')
    .select('id,correct_option')
    .eq('topic_id', topic.id);
  if (questionError) return jsonResponse({ message: retryMessage }, 500, cors);
  if (!questions || questions.length !== 10)
    return jsonResponse(
      { message: 'This quiz is not available yet. Choose another topic.' },
      404,
      cors,
    );
  const answers = body.answers as QuizAnswer[];
  const ids = new Set(questions.map((question) => question.id));
  if (
    answers.length !== 10 ||
    answers.some(
      (answer) =>
        !answer ||
        typeof answer.question_id !== 'string' ||
        !Number.isInteger(answer.selected_option) ||
        answer.selected_option < 1 ||
        answer.selected_option > 4,
    ) ||
    new Set(answers.map((answer) => answer.question_id)).size !== 10 ||
    answers.some((answer) => !ids.has(answer.question_id))
  ) {
    return jsonResponse(
      { message: 'Please answer the remaining questions before submitting.' },
      400,
      cors,
    );
  }
  const score = scoreQuiz(questions, answers);
  const previous = await admin
    .from('quiz_attempts')
    .select('score')
    .eq('learner_id', userId)
    .eq('topic_id', topic.id)
    .order('created_at', { ascending: false })
    .limit(1);
  const inserted = await admin
    .from('quiz_attempts')
    .insert({
      submission_id: body.submission_id,
      learner_id: userId,
      topic_id: topic.id,
      correct_count: score.correctCount,
      score: score.score,
    })
    .select('id,topic_id,score,correct_count,created_at')
    .single();
  if (inserted.error) {
    if (inserted.error.message.includes('rate_limit_quizzes'))
      return jsonResponse({ message: rateLimited }, 429, cors);
    if (inserted.error.message.includes('lesson_required'))
      return jsonResponse({ message: lessonRequired }, 403, cors);
    if (inserted.error.message.includes('duplicate key')) {
      const retry = await admin
        .from('quiz_attempts')
        .select('id,topic_id,score,correct_count,created_at')
        .eq('submission_id', body.submission_id)
        .eq('learner_id', userId)
        .maybeSingle();
      if (retry.data?.topic_id === topic.id)
        return jsonResponse(
          { attempt: retry.data, previousScore: previous.data?.[0]?.score ?? null },
          200,
          cors,
        );
    }
    return jsonResponse({ message: retryMessage }, 500, cors);
  }
  return jsonResponse(
    { attempt: inserted.data, previousScore: previous.data?.[0]?.score ?? null },
    200,
    cors,
  );
});
