import { createClient } from 'npm:@supabase/supabase-js@2';
import { getCorsHeaders } from '../_shared/cors.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

Deno.serve(async (request) => {
  const cors = getCorsHeaders(request.headers.get('Origin'), Deno.env.get('APP_BASE_URL') ?? '');
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  const body = await request.json().catch(() => null);
  if (!body || typeof body.topic_id !== 'string' || !uuidPattern.test(body.topic_id)) {
    return jsonResponse(
      { message: 'This quiz is not available yet. Choose another topic.' },
      400,
      cors,
    );
  }
  const token = request.headers.get('Authorization')?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token)
    return jsonResponse(
      { message: 'You do not have permission to view this information.' },
      401,
      cors,
    );
  const url = Deno.env.get('SUPABASE_URL')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
  const adminKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: authData, error: authError } = await auth.auth.getUser(token);
  if (authError || !authData.user)
    return jsonResponse(
      { message: 'You do not have permission to view this information.' },
      401,
      cors,
    );
  const admin = createClient(url, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: learner, error: learnerError } = await admin
    .from('learners')
    .select('grade,consent_status')
    .eq('id', authData.user.id)
    .maybeSingle();
  if (learnerError || !learner || !['Approved', 'Not needed'].includes(learner.consent_status)) {
    return jsonResponse(
      { message: 'You do not have permission to view this information.' },
      403,
      cors,
    );
  }
  const { data: topic, error: topicError } = await admin
    .from('topics')
    .select('id,subject,title,grade')
    .eq('id', body.topic_id)
    .eq('published', true)
    .maybeSingle();
  if (topicError || !topic || topic.grade !== learner.grade) {
    return jsonResponse(
      { message: 'This quiz is not available yet. Choose another topic.' },
      404,
      cors,
    );
  }
  const { data: questions, error: questionError } = await admin
    .from('questions')
    .select('id,question_text,option_1,option_2,option_3,option_4')
    .eq('topic_id', topic.id);
  if (questionError)
    return jsonResponse({ message: 'We could not load this quiz. Try again.' }, 500, cors);
  if (!questions || questions.length !== 10)
    return jsonResponse(
      { message: 'This quiz is not available yet. Choose another topic.' },
      404,
      cors,
    );
  const { data: unlocked, error: unlockError } = await admin.rpc('quiz_unlocked', {
    learner: authData.user.id,
    topic: topic.id,
  });
  if (unlockError)
    return jsonResponse({ message: 'We could not load this quiz. Try again.' }, 500, cors);
  if (!unlocked) {
    const { data: lesson } = await admin
      .from('lessons')
      .select('id')
      .eq('topic_id', topic.id)
      .eq('published', true)
      .maybeSingle();
    return jsonResponse(
      { message: 'Study the lesson before taking this quiz.', locked: true, lessonId: lesson?.id },
      403,
      cors,
    );
  }
  for (let index = questions.length - 1; index > 0; index -= 1) {
    const swapIndex = crypto.getRandomValues(new Uint32Array(1))[0]! % (index + 1);
    [questions[index], questions[swapIndex]] = [questions[swapIndex]!, questions[index]!];
  }
  const quizQuestions = questions.map((question) => ({
    id: question.id,
    text: question.question_text,
    options: [question.option_1, question.option_2, question.option_3, question.option_4],
  }));
  return jsonResponse(
    {
      quiz: {
        topic: { id: topic.id, subject: topic.subject, title: topic.title },
        questions: quizQuestions,
      },
    },
    200,
    cors,
  );
});
