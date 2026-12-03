export type LessonRecommendation = 'lesson' | 'none' | { kind: 'unavailable'; message: string };

export function lessonRecommendation(
  score: number,
  lessonAvailable: boolean,
): LessonRecommendation {
  if (score >= 80) return 'none';
  if (!lessonAvailable) {
    return {
      kind: 'unavailable',
      message: 'We do not have a lesson for this topic yet. Try another topic.',
    };
  }
  return 'lesson';
}
