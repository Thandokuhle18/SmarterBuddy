import { beforeEach, describe, expect, it, vi } from 'vitest';

const db = vi.hoisted(() => ({
  from: vi.fn(),
  rpc: vi.fn(),
  chains: [] as Array<Record<string, ReturnType<typeof vi.fn>>>,
}));
vi.mock('../../src/lib/supabase', () => ({ supabase: { from: db.from, rpc: db.rpc } }));
import {
  completeLesson,
  getDashboard,
  getLesson,
  submitPractice,
} from '../../src/features/lessons/api';

function query(result: unknown) {
  const chain: Record<string, ReturnType<typeof vi.fn>> = {};
  for (const method of ['select', 'eq', 'order', 'limit']) chain[method] = vi.fn(() => chain);
  chain.maybeSingle = vi.fn().mockResolvedValue(result);
  chain.then = vi.fn((resolve: (value: unknown) => unknown) =>
    Promise.resolve(result).then(resolve),
  );
  db.chains.push(chain);
  return chain;
}

beforeEach(() => {
  vi.clearAllMocks();
  db.chains = [];
});

describe('lesson data API', () => {
  it('builds dashboard topics, study state, up next and active goal scores', async () => {
    const topicRows = [
      {
        id: 't1',
        subject: 'Maths',
        title: 'Algebra',
        lessons: [
          {
            id: 'l1',
            title: 'Equations',
            min_study_seconds: 60,
            content: 'Read',
            example: 'Example',
            practice_question: 'Solve',
            lesson_completions: [],
          },
        ],
        quiz_attempts: [
          { score: 40, created_at: '2026-11-30' },
          { score: 55, created_at: '2026-12-01' },
        ],
      },
      {
        id: 't2',
        subject: 'Science',
        title: 'Energy',
        lessons: {
          id: 'l2',
          title: 'Work',
          min_study_seconds: 60,
          content: 'Read',
          example: 'Example',
          practice_question: 'Solve',
          lesson_completions: [{ completed_at: '2026-12-02' }],
        },
        quiz_attempts: [{ score: 85, created_at: '2026-12-01' }],
      },
      {
        id: 't3',
        subject: 'Maths',
        title: 'Numbers',
        lessons: [
          {
            id: 'l3',
            title: 'Fractions',
            min_study_seconds: 45,
            content: 'Read',
            example: 'Example',
            practice_question: 'Solve',
            lesson_completions: [],
          },
        ],
        quiz_attempts: [],
      },
    ];
    const topicQuery = query({ data: topicRows, error: null });
    const goalQuery = query({
      data: [
        { id: 'g1', title: 'Improve', target_score: 80, target_date: '2027-01-01', topic_id: 't1' },
      ],
      error: null,
    });
    db.from.mockReturnValueOnce(topicQuery).mockReturnValueOnce(goalQuery);
    const result = await getDashboard(10);
    expect(topicQuery.select).toHaveBeenCalledWith(expect.stringContaining('practice_question'));
    expect(goalQuery.order).toHaveBeenCalledWith('target_date', { ascending: true });
    expect(result.topics.map((topic) => topic.level)).toEqual(['Needs practice', 'Strong', null]);
    expect(result.upNext).toEqual({ lessonId: 'l1', title: 'Equations', topicTitle: 'Algebra' });
    expect(result.goals[0]?.currentScore).toBe(55);
  });

  it('returns empty dashboard data and no up next when queries are empty', async () => {
    db.from
      .mockReturnValueOnce(query({ data: null, error: null }))
      .mockReturnValueOnce(query({ data: null, error: null }));
    await expect(getDashboard(8)).resolves.toEqual({ topics: [], goals: [], upNext: null });
  });

  it.each(['topics', 'goals'] as const)('surfaces %s query errors', async (failed) => {
    const error = new Error(`${failed} failed`);
    const ok = { data: [], error: null };
    db.from
      .mockReturnValueOnce(query(failed === 'topics' ? { data: null, error } : ok))
      .mockReturnValueOnce(query(failed === 'goals' ? { data: null, error } : ok));
    await expect(getDashboard(9)).rejects.toBe(error);
  });

  it('rejects a topic whose lesson relation is empty', async () => {
    db.from
      .mockReturnValueOnce(
        query({
          data: [{ id: 't', subject: 'Maths', title: 'Algebra', lessons: [], quiz_attempts: [] }],
          error: null,
        }),
      )
      .mockReturnValueOnce(query({ data: [], error: null }));
    await expect(getDashboard(9)).rejects.toThrow('This lesson is not available.');
  });

  it('fetches and starts a published lesson, marking its completed state', async () => {
    const lessonQuery = query({
      data: {
        id: 'l1',
        title: 'Equations',
        min_study_seconds: 60,
        content: 'Read',
        example: 'Example',
        practice_question: 'Solve',
        topic_id: 't1',
        topics: { id: 't1', subject: 'Maths', title: 'Algebra' },
      },
      error: null,
    });
    const completionQuery = query({ data: { completed_at: '2026-12-02' }, error: null });
    const attemptsQuery = query({ data: [], error: null });
    db.from
      .mockReturnValueOnce(lessonQuery)
      .mockReturnValueOnce(completionQuery)
      .mockReturnValueOnce(attemptsQuery);
    db.rpc.mockResolvedValue({
      data: [{ started_at: '2026-12-03T10:00:00Z', min_study_seconds: 60 }],
      error: null,
    });
    await expect(getLesson('l1')).resolves.toMatchObject({
      id: 'l1',
      topicId: 't1',
      completed: true,
      hasAttempts: false,
    });
    expect(db.rpc).toHaveBeenCalledWith('start_lesson', { lesson_id: 'l1' });
  });

  it('rejects missing lessons, start errors and a lesson without topic details', async () => {
    db.from.mockReturnValueOnce(query({ data: null, error: null }));
    await expect(getLesson('missing')).rejects.toThrow('This lesson is not available.');
    db.from.mockReturnValueOnce(
      query({ data: { topics: { id: 't', subject: 'Maths', title: 'A' } }, error: null }),
    );
    db.rpc.mockResolvedValueOnce({ data: null, error: new Error('not allowed') });
    await expect(getLesson('l')).rejects.toThrow('not allowed');
    db.from.mockReturnValueOnce(query({ data: { topics: null }, error: null }));
    await expect(getLesson('l')).rejects.toThrow('This lesson is not available.');
  });

  it('surfaces dependent lesson query errors and requires renewed study after a low score', async () => {
    db.from.mockReturnValueOnce(
      query({
        data: {
          id: 'l',
          title: 'T',
          min_study_seconds: 1,
          content: 'c',
          example: 'e',
          practice_question: 'p',
          topic_id: 't',
          topics: { id: 't', subject: 'S', title: 'T' },
        },
        error: null,
      }),
    );
    db.rpc.mockResolvedValue({ data: [{ started_at: 'now', min_study_seconds: 1 }], error: null });
    const error = new Error('completion read');
    db.from
      .mockReturnValueOnce(query({ data: null, error }))
      .mockReturnValueOnce(query({ data: [], error: null }));
    await expect(getLesson('l')).rejects.toBe(error);
    db.from.mockReturnValueOnce(
      query({
        data: {
          id: 'l',
          title: 'T',
          min_study_seconds: 1,
          content: 'c',
          example: 'e',
          practice_question: 'p',
          topic_id: 't',
          topics: { id: 't', subject: 'S', title: 'T' },
        },
        error: null,
      }),
    );
    db.from
      .mockReturnValueOnce(query({ data: { completed_at: '2026-12-01' }, error: null }))
      .mockReturnValueOnce(query({ data: [{ score: 50, created_at: '2026-12-02' }], error: null }));
    await expect(getLesson('l')).resolves.toMatchObject({ completed: false, hasAttempts: true });
  });

  it('forwards practice submission and lesson completion results and errors', async () => {
    db.rpc
      .mockResolvedValueOnce({ data: 'Correct', error: null })
      .mockResolvedValueOnce({ data: 'Completed', error: null });
    await expect(submitPractice('l', 'answer')).resolves.toBe('Correct');
    await expect(completeLesson('l')).resolves.toBe('Completed');
    db.rpc.mockResolvedValueOnce({ data: null, error: new Error('practice denied') });
    await expect(submitPractice('l', 'answer')).rejects.toThrow('practice denied');
    db.rpc.mockResolvedValueOnce({ data: null, error: new Error('completion denied') });
    await expect(completeLesson('l')).rejects.toThrow('completion denied');
  });
});
