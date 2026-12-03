import { beforeEach, describe, expect, it, vi } from 'vitest';
const db = vi.hoisted(() => ({ invoke: vi.fn(), from: vi.fn() }));
vi.mock('../../src/lib/supabase', () => ({
  supabase: { functions: { invoke: db.invoke }, from: db.from },
}));
import { getQuiz, getQuizResult, submitQuiz } from '../../src/features/quizzes/api';

function query(result: unknown) {
  const chain: Record<string, ReturnType<typeof vi.fn>> = {};
  for (const method of ['select', 'eq', 'lt', 'order', 'limit']) chain[method] = vi.fn(() => chain);
  chain.maybeSingle = vi.fn().mockResolvedValue(result);
  chain.then = vi.fn((resolve: (value: unknown) => unknown) =>
    Promise.resolve(result).then(resolve),
  );
  return chain;
}

beforeEach(() => vi.clearAllMocks());

describe('quiz client API', () => {
  it('loads only quizzes with ten four-option questions', async () => {
    const quiz = {
      topic: { id: 'topic', subject: 'Mathematics', title: 'Algebra' },
      questions: Array.from({ length: 10 }, (_, index) => ({
        id: `q${index}`,
        text: 'Question',
        options: ['A', 'B', 'C', 'D'],
      })),
    };
    db.invoke.mockResolvedValue({ data: { quiz }, error: null });
    await expect(getQuiz('topic')).resolves.toEqual(quiz);
    db.invoke.mockResolvedValue({ data: { quiz: { ...quiz, questions: [] } }, error: null });
    await expect(getQuiz('topic')).rejects.toThrow(
      'This quiz is not available yet. Choose another topic.',
    );
  });

  it('preserves a lesson id when the server locks a quiz', async () => {
    db.invoke.mockResolvedValue({
      data: null,
      error: Object.assign(new Error('locked'), {
        context: new Response(
          JSON.stringify({
            message: 'Study the lesson before taking this quiz.',
            locked: true,
            lessonId: 'lesson-1',
          }),
          { status: 403 },
        ),
      }),
    });
    await expect(getQuiz('topic')).rejects.toMatchObject({
      message: 'Study the lesson before taking this quiz.',
      lessonId: 'lesson-1',
    });
  });

  it('returns the server error message when loading or submitting fails', async () => {
    db.invoke.mockResolvedValue({
      data: null,
      error: Object.assign(new Error('failed'), {
        context: new Response(
          JSON.stringify({ message: 'Study the lesson before taking this quiz.' }),
          { status: 403 },
        ),
      }),
    });
    await expect(getQuiz('topic')).rejects.toThrow('Study the lesson before taking this quiz.');
    await expect(submitQuiz('topic', 'submission', [])).rejects.toThrow(
      'Study the lesson before taking this quiz.',
    );
  });

  it('submits selected options with a client-created submission id', async () => {
    db.invoke.mockResolvedValue({
      data: { attempt: { id: 'attempt', score: 80, correct_count: 8 }, previousScore: 50 },
      error: null,
    });
    await expect(
      submitQuiz('topic', 'submission-id', [{ questionId: 'q1', selectedOption: 2 }]),
    ).resolves.toEqual({ attemptId: 'attempt', score: 80, correctCount: 8, previousScore: 50 });
    expect(db.invoke).toHaveBeenCalledWith('submit-quiz', {
      body: {
        submission_id: 'submission-id',
        topic_id: 'topic',
        answers: [{ question_id: 'q1', selected_option: 2 }],
      },
    });
  });

  it('loads a result with previous score and lesson recommendation', async () => {
    db.from
      .mockReturnValueOnce(
        query({
          data: {
            id: 'a2',
            topic_id: 't',
            score: 70,
            correct_count: 7,
            created_at: '2026-12-02',
            topics: {
              id: 't',
              subject: 'Mathematics',
              title: 'Algebra',
              lessons: [{ id: 'l', title: 'Equations', published: true }],
            },
          },
          error: null,
        }),
      )
      .mockReturnValueOnce(query({ data: [{ score: 50 }], error: null }));
    await expect(getQuizResult('a2')).resolves.toMatchObject({
      score: 70,
      previousScore: 50,
      level: 'Developing',
      recommendation: 'lesson',
      lesson: { id: 'l' },
    });
  });

  it('distinguishes an unknown result from result-load errors', async () => {
    db.from.mockReturnValueOnce(query({ data: null, error: null }));
    await expect(getQuizResult('missing')).rejects.toThrow('We could not find these results.');
    db.from.mockReturnValueOnce(query({ data: null, error: new Error('network') }));
    await expect(getQuizResult('broken')).rejects.toThrow(
      'We could not load your results. Try again.',
    );
  });
});
