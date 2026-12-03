export type UpNextCandidate = {
  topicId: string;
  lessonId: string;
  title: string;
  topicTitle: string;
  score: number;
  attemptedAt: string;
  completedAt: string | null;
  grade: number;
};

export function getUpNext(candidates: UpNextCandidate[], grade: number): UpNextCandidate | null {
  return (
    candidates
      .filter((candidate) => candidate.grade === grade && candidate.score < 80)
      .filter(
        (candidate) => !candidate.completedAt || candidate.completedAt <= candidate.attemptedAt,
      )
      .sort((left, right) => right.attemptedAt.localeCompare(left.attemptedAt))[0] ?? null
  );
}
