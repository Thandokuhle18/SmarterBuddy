import { levelForScore, type TopicLevel } from './level';

export type QuizProgressInput = {
  topicId: string;
  title: string;
  subject: string;
  grade: number;
  score: number;
  createdAt: string;
};

export type TopicProgress = {
  topicId: string;
  title: string;
  subject: string;
  grade: number;
  latestScore: number;
  previousScore: number | null;
  level: TopicLevel;
};

export function buildTopicProgress(attempts: QuizProgressInput[]): TopicProgress[] {
  const grouped = new Map<string, QuizProgressInput[]>();
  for (const attempt of attempts)
    grouped.set(attempt.topicId, [...(grouped.get(attempt.topicId) ?? []), attempt]);
  return [...grouped.entries()].map(([topicId, records]) => {
    records.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    const latest = records[0]!;
    return {
      topicId,
      title: latest.title,
      subject: latest.subject,
      grade: latest.grade,
      latestScore: latest.score,
      previousScore: records[1]?.score ?? null,
      level: levelForScore(latest.score),
    };
  });
}
