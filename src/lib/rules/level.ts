export type TopicLevel = 'Needs practice' | 'Developing' | 'Strong';

export function levelForScore(score: number): TopicLevel {
  if (score < 60) return 'Needs practice';
  if (score < 80) return 'Developing';
  return 'Strong';
}
