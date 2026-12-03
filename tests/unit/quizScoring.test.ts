import { describe, expect, it } from 'vitest';
import { scoreQuiz } from '../../supabase/functions/_shared/scoring';

const questions = Array.from({ length: 10 }, (_, index) => ({
  id: `q${index + 1}`,
  correct_option: 1,
}));

describe('server quiz scoring', () => {
  it.each([
    [0, 0],
    [5, 50],
    [8, 80],
    [10, 100],
  ] as const)('scores %i answers as %i percent', (correct, score) => {
    const answers = questions.map((question, index) => ({
      question_id: question.id,
      selected_option: index < correct ? 1 : 2,
    }));
    expect(scoreQuiz(questions, answers)).toEqual({ correctCount: correct, score });
  });
});
