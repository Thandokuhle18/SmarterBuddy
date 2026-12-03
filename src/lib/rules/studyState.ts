export type StudyState = 'lesson-needed' | 'quiz-ready' | 'study-again' | 'retake-ready';

export type StudyStateInput = {
  completedAt: string | null;
  latestAttempt: { score: number; createdAt: string } | null;
};

export function studyState({ completedAt, latestAttempt }: StudyStateInput): StudyState {
  if (latestAttempt && latestAttempt.score >= 80) return 'retake-ready';
  if (!completedAt) return 'lesson-needed';
  if (!latestAttempt) return 'quiz-ready';

  return new Date(completedAt).getTime() > new Date(latestAttempt.createdAt).getTime()
    ? 'quiz-ready'
    : 'study-again';
}
