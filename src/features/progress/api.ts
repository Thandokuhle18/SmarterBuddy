import { supabase } from '../../lib/supabase';
import { buildTopicProgress } from '../../lib/rules/progress';
import type { QuizProgressInput, TopicProgress } from '../../lib/rules/progress';
import type { GoalView } from './GoalCard';
import type { GoalTopicOption } from './GoalForm';

export type CompletedLesson = { id: string; title: string; completedAt: string };
export type ProgressData = {
  results: TopicProgress[];
  lessons: CompletedLesson[];
  goals: GoalView[];
  topics: GoalTopicOption[];
};

export async function getProgress(grade: number): Promise<ProgressData> {
  const [attempts, lessons, goals, topics] = await Promise.all([
    supabase
      .from('quiz_attempts')
      .select('topic_id,score,created_at,topics!inner(title,subject,grade)')
      .order('created_at', { ascending: false }),
    supabase
      .from('lesson_completions')
      .select('id,completed_at,lessons!inner(title)')
      .order('completed_at', { ascending: false }),
    supabase
      .from('goals')
      .select(
        'id,title,topic_id,target_score,target_date,status,career_id,topics!inner(title),careers(title)',
      )
      .neq('status', 'Cancelled')
      .order('created_at', { ascending: false }),
    supabase.from('topics').select('id,title,grade').eq('grade', grade).order('title'),
  ]);
  if (attempts.error) throw attempts.error;
  if (lessons.error) throw lessons.error;
  if (goals.error) throw goals.error;
  if (topics.error) throw topics.error;
  const rows = (attempts.data ?? []) as unknown as Array<{
    topic_id: string;
    score: number;
    created_at: string;
    topics: { title: string; subject: string; grade: number };
  }>;
  const results = buildTopicProgress(
    rows.map((row): QuizProgressInput => ({
      topicId: row.topic_id,
      title: row.topics.title,
      subject: row.topics.subject,
      grade: row.topics.grade,
      score: row.score,
      createdAt: row.created_at,
    })),
  );
  const latestScores = new Map(results.map((result) => [result.topicId, result.latestScore]));
  const lessonRows = (lessons.data ?? []) as unknown as Array<{
    id: string;
    completed_at: string;
    lessons: { title: string };
  }>;
  const goalRows = (goals.data ?? []) as unknown as Array<{
    id: string;
    title: string;
    topic_id: string;
    target_score: number;
    target_date: string;
    status: GoalView['status'];
    topics: { title: string };
    careers: { title: string } | null;
  }>;
  const topicRows = (topics.data ?? []) as unknown as Array<{
    id: string;
    title: string;
    grade: number;
  }>;
  return {
    results,
    lessons: lessonRows.map((row) => ({
      id: row.id,
      title: row.lessons.title,
      completedAt: row.completed_at,
    })),
    goals: goalRows.map((row) => ({
      id: row.id,
      title: row.title,
      topicTitle: row.topics.title,
      targetScore: row.target_score,
      targetDate: row.target_date,
      currentScore: latestScores.get(row.topic_id) ?? null,
      status: row.status,
      careerTitle: row.careers?.title ?? null,
    })),
    topics: topicRows.flatMap((topic) =>
      latestScores.has(topic.id)
        ? [{ id: topic.id, title: topic.title, latestScore: latestScores.get(topic.id)! }]
        : [],
    ),
  };
}

export async function createGoal(input: {
  title: string;
  topicId: string;
  targetScore: number;
  targetDate: string;
  careerId?: string;
}): Promise<void> {
  const { data: userData, error: authError } = await supabase.auth.getUser();
  if (authError || !userData.user) throw authError ?? new Error('A signed-in learner is required.');
  const { data, error } = await supabase
    .from('goals')
    .insert({
      learner_id: userData.user.id,
      career_id: input.careerId ?? null,
      title: input.title,
      topic_id: input.topicId,
      target_score: input.targetScore,
      target_date: input.targetDate,
    })
    .select('id')
    .single();
  if (error) throw error;
  void data;
}

export async function cancelGoal(goalId: string) {
  const { error } = await supabase
    .from('goals')
    .update({ status: 'Cancelled' })
    .eq('id', goalId)
    .eq('status', 'Active');
  if (error) throw error;
}
