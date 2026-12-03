import { studyState } from '../../lib/rules/studyState';
import type { DashboardData, DashboardGoal } from './Dashboard';
import type { LessonViewData } from './Lesson';
import type { TopicCardData } from '../../components/TopicCard';
import { supabase } from '../../lib/supabase';

type LessonRelation = {
  id: string;
  title: string;
  min_study_seconds: number;
  content: string;
  example: string;
  practice_question: string;
  lesson_completions: { completed_at: string }[];
};

type DashboardTopicRow = {
  id: string;
  subject: string;
  title: string;
  lessons: LessonRelation | LessonRelation[] | null;
  quiz_attempts: { score: number; created_at: string }[];
};

type LessonRow = {
  id: string;
  title: string;
  min_study_seconds: number;
  content: string;
  example: string;
  practice_question: string;
  topic_id: string;
  topics: { id: string; subject: string; title: string } | null;
};

function single<T>(relation: T | T[] | null): T | null {
  return Array.isArray(relation) ? (relation[0] ?? null) : relation;
}

function latest<T extends { created_at: string }>(items: T[]): T | null {
  return (
    [...items].sort((left, right) => right.created_at.localeCompare(left.created_at))[0] ?? null
  );
}

function levelForScore(score: number | null): TopicCardData['level'] {
  if (score === null) return null;
  if (score < 60) return 'Needs practice';
  if (score < 80) return 'Developing';
  return 'Strong';
}

export async function getDashboard(grade: number): Promise<DashboardData> {
  const [topicsResult, goalsResult] = await Promise.all([
    supabase
      .from('topics')
      .select(
        'id,subject,title,lessons!inner(id,title,min_study_seconds,content,example,practice_question,lesson_completions(completed_at)),quiz_attempts(score,created_at)',
      )
      .eq('grade', grade)
      .eq('published', true)
      .eq('lessons.published', true),
    supabase
      .from('goals')
      .select('id,title,target_score,target_date,topic_id,status')
      .eq('status', 'Active')
      .order('target_date', { ascending: true })
      .limit(2),
  ]);
  if (topicsResult.error) throw topicsResult.error;
  if (goalsResult.error) throw goalsResult.error;

  const rows = (topicsResult.data ?? []) as unknown as DashboardTopicRow[];
  const latestByTopic = new Map<string, { score: number; created_at: string } | null>();
  const topics = rows.map((row): TopicCardData => {
    const lesson = single(row.lessons);
    if (!lesson) throw new Error('This lesson is not available.');
    const latestAttempt = latest(row.quiz_attempts);
    const completion = [...lesson.lesson_completions].sort((a, b) =>
      b.completed_at.localeCompare(a.completed_at),
    )[0];
    latestByTopic.set(row.id, latestAttempt);
    return {
      id: row.id,
      lessonId: lesson.id,
      subject: row.subject,
      title: row.title,
      level: levelForScore(latestAttempt?.score ?? null),
      studyState: studyState({
        completedAt: completion?.completed_at ?? null,
        latestAttempt: latestAttempt
          ? { score: latestAttempt.score, createdAt: latestAttempt.created_at }
          : null,
      }),
    };
  });

  const upNextRow = rows
    .map((row) => {
      const lesson = single(row.lessons);
      const latestAttempt = latestByTopic.get(row.id);
      if (!lesson || !latestAttempt || latestAttempt.score >= 80) return null;
      const completion = latest(
        lesson.lesson_completions.map((item) => ({ created_at: item.completed_at })),
      );
      return completion && completion.created_at > latestAttempt.created_at
        ? null
        : {
            lessonId: lesson.id,
            title: lesson.title,
            topicTitle: row.title,
            createdAt: latestAttempt.created_at,
          };
    })
    .filter((row): row is NonNullable<typeof row> => row !== null)
    .sort((left, right) => right.createdAt.localeCompare(left.createdAt))[0];

  const rawGoals = goalsResult.data ?? [];
  const goals: DashboardGoal[] = rawGoals.map((goal) => ({
    id: goal.id,
    title: goal.title,
    targetScore: goal.target_score,
    targetDate: goal.target_date,
    currentScore: latestByTopic.get(goal.topic_id)?.score ?? null,
  }));

  return {
    topics,
    goals,
    upNext: upNextRow
      ? { lessonId: upNextRow.lessonId, title: upNextRow.title, topicTitle: upNextRow.topicTitle }
      : null,
  };
}

export async function getLesson(lessonId: string): Promise<LessonViewData> {
  const { data: row, error } = await supabase
    .from('lessons')
    .select(
      'id,title,min_study_seconds,content,example,practice_question,topic_id,topics!inner(id,subject,title)',
    )
    .eq('id', lessonId)
    .eq('published', true)
    .maybeSingle();
  if (error || !row) throw new Error('This lesson is not available.');

  const lessonRow = row as unknown as LessonRow;
  const topic = lessonRow.topics;
  if (!topic) throw new Error('This lesson is not available.');

  const { data: startRows, error: startError } = await supabase.rpc('start_lesson', {
    lesson_id: lessonId,
  });
  if (startError || !startRows?.[0])
    throw new Error(startError?.message ?? 'This lesson is not available.');

  const [completionResult, attemptsResult] = await Promise.all([
    supabase
      .from('lesson_completions')
      .select('completed_at')
      .eq('lesson_id', lessonId)
      .maybeSingle(),
    supabase
      .from('quiz_attempts')
      .select('score,created_at')
      .eq('topic_id', topic.id)
      .order('created_at', { ascending: false })
      .limit(1),
  ]);
  if (completionResult.error) throw completionResult.error;
  if (attemptsResult.error) throw attemptsResult.error;
  const latestAttempt = attemptsResult.data?.[0] ?? null;
  const completion = completionResult.data;
  const requiresNewStudy = Boolean(
    latestAttempt &&
    latestAttempt.score < 80 &&
    (!completion || completion.completed_at <= latestAttempt.created_at),
  );

  return {
    id: lessonRow.id,
    topicId: topic.id,
    subject: topic.subject,
    topicTitle: topic.title,
    title: lessonRow.title,
    content: lessonRow.content,
    example: lessonRow.example,
    practiceQuestion: lessonRow.practice_question,
    startedAt: startRows[0].started_at,
    minStudySeconds: startRows[0].min_study_seconds,
    completed: Boolean(completion) && !requiresNewStudy,
    hasAttempts: Boolean(latestAttempt),
  };
}

export async function submitPractice(lessonId: string, answer: string): Promise<string> {
  const { data, error } = await supabase.rpc('submit_practice', { lesson_id: lessonId, answer });
  if (error) throw error;
  return data;
}

export async function completeLesson(lessonId: string): Promise<string> {
  const { data, error } = await supabase.rpc('complete_lesson', { lesson_id: lessonId });
  if (error) throw error;
  return data;
}
