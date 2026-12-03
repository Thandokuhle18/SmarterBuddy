import { supabase } from '../../lib/supabase';
import { levelForScore, type TopicLevel } from '../../lib/rules/level';
import { lessonRecommendation } from '../../lib/rules/lesson';

export type QuizQuestion = { id: string; text: string; options: string[] };
export type QuizData = {
  topic: { id: string; subject: string; title: string };
  questions: QuizQuestion[];
};
export type QuizAnswer = { questionId: string; selectedOption: number };
export type QuizResult = {
  attemptId: string;
  topicId: string;
  subject: string;
  topicTitle: string;
  score: number;
  correctCount: number;
  level: TopicLevel;
  previousScore: number | null;
  lesson: { id: string; title: string } | null;
  recommendation: ReturnType<typeof lessonRecommendation>;
};
type FunctionError = Error & { context?: unknown };

export class QuizLoadError extends Error {
  constructor(
    message: string,
    readonly lessonId?: string,
  ) {
    super(message);
  }
}

async function functionMessage(error: FunctionError, fallback: string): Promise<string> {
  if (error.context instanceof Response) {
    const payload = await error.context
      .clone()
      .json()
      .catch(() => null);
    if (typeof payload?.message === 'string') return payload.message;
  }
  return fallback;
}

export async function getQuiz(topicId: string): Promise<QuizData> {
  const { data, error } = await supabase.functions.invoke<{ quiz: QuizData }>('get-quiz', {
    body: { topic_id: topicId },
  });
  if (error) {
    if (error.context instanceof Response) {
      const payload = await error.context
        .clone()
        .json()
        .catch(() => null);
      if (payload?.locked === true) {
        throw new QuizLoadError('Study the lesson before taking this quiz.', payload.lessonId);
      }
    }
    throw new Error(await functionMessage(error, 'We could not load this quiz. Try again.'));
  }
  if (
    !data?.quiz ||
    data.quiz.questions.length !== 10 ||
    data.quiz.questions.some((question) => question.options.length !== 4)
  ) {
    throw new Error('This quiz is not available yet. Choose another topic.');
  }
  return data.quiz;
}

export async function submitQuiz(topicId: string, submissionId: string, answers: QuizAnswer[]) {
  const { data, error } = await supabase.functions.invoke<{
    attempt: { id: string; score: number; correct_count: number };
    previousScore: number | null;
  }>('submit-quiz', {
    body: {
      submission_id: submissionId,
      topic_id: topicId,
      answers: answers.map(({ questionId, selectedOption }) => ({
        question_id: questionId,
        selected_option: selectedOption,
      })),
    },
  });
  if (error)
    throw new Error(await functionMessage(error, 'We could not submit your quiz. Try again.'));
  if (!data?.attempt) throw new Error('We could not submit your quiz. Try again.');
  return {
    attemptId: data.attempt.id,
    score: data.attempt.score,
    correctCount: data.attempt.correct_count,
    previousScore: data.previousScore,
  };
}

export async function getQuizResult(attemptId: string): Promise<QuizResult> {
  const { data: attempt, error } = await supabase
    .from('quiz_attempts')
    .select(
      'id,topic_id,score,correct_count,created_at,topics!inner(id,subject,title,lessons(id,title,published))',
    )
    .eq('id', attemptId)
    .maybeSingle();
  if (error) throw new Error('We could not load your results. Try again.');
  if (!attempt) throw new Error('We could not find these results.');
  const { data: previous, error: previousError } = await supabase
    .from('quiz_attempts')
    .select('score')
    .eq('topic_id', attempt.topic_id)
    .lt('created_at', attempt.created_at)
    .order('created_at', { ascending: false })
    .limit(1);
  if (previousError) throw new Error('We could not load your results. Try again.');
  const topic = attempt.topics as unknown as {
    id: string;
    subject: string;
    title: string;
    lessons: { id: string; title: string; published: boolean }[] | null;
  };
  const lesson = topic.lessons?.find((entry) => entry.published) ?? null;
  return {
    attemptId: attempt.id,
    topicId: topic.id,
    subject: topic.subject,
    topicTitle: topic.title,
    score: attempt.score,
    correctCount: attempt.correct_count,
    level: levelForScore(attempt.score),
    previousScore: previous?.[0]?.score ?? null,
    lesson: lesson ? { id: lesson.id, title: lesson.title } : null,
    recommendation: lessonRecommendation(attempt.score, Boolean(lesson)),
  };
}
