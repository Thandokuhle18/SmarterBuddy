import { beforeEach, describe, expect, it, vi } from 'vitest';

const store = vi.hoisted(() => ({
  from: vi.fn(),
  getUser: vi.fn().mockResolvedValue({ data: { user: { id: 'learner' } }, error: null }),
}));
vi.mock('../../src/lib/supabase', () => ({
  supabase: { from: store.from, auth: { getUser: store.getUser } },
}));
import { cancelGoal, createGoal, getProgress } from '../../src/features/progress/api';

function resultChain(result: { data?: unknown; error?: unknown }) {
  const chain: Record<string, unknown> = {};
  for (const method of ['select', 'order', 'neq', 'eq', 'insert', 'update'])
    chain[method] = vi.fn(() => chain);
  chain.single = vi.fn(() => Promise.resolve(result));
  chain.then = (resolve: (value: unknown) => unknown, reject?: (reason: unknown) => unknown) =>
    Promise.resolve(result).then(resolve, reject);
  return chain;
}

describe('progress API', () => {
  beforeEach(() => store.from.mockReset());
  it('combines latest and previous scores, completions, active goals and attempted current-grade topics', async () => {
    store.from
      .mockReturnValueOnce(
        resultChain({
          data: [
            {
              topic_id: 't1',
              score: 50,
              created_at: '2026-01-01',
              topics: { title: 'Algebra', subject: 'Maths', grade: 9 },
            },
            {
              topic_id: 't1',
              score: 70,
              created_at: '2026-02-01',
              topics: { title: 'Algebra', subject: 'Maths', grade: 9 },
            },
          ],
        }),
      )
      .mockReturnValueOnce(
        resultChain({
          data: [
            { id: 'l', completed_at: '2026-10-14T10:00:00Z', lessons: { title: 'Equations' } },
          ],
        }),
      )
      .mockReturnValueOnce(
        resultChain({
          data: [
            {
              id: 'g',
              title: 'Reach 80%',
              topic_id: 't1',
              target_score: 80,
              target_date: '2026-11-30',
              status: 'Active',
              topics: { title: 'Algebra' },
              careers: null,
            },
          ],
        }),
      )
      .mockReturnValueOnce(
        resultChain({
          data: [
            { id: 't1', title: 'Algebra', grade: 10 },
            { id: 't2', title: 'No attempt', grade: 10 },
          ],
        }),
      );
    const data = await getProgress(10);
    expect(data.results[0]).toMatchObject({ latestScore: 70, previousScore: 50 });
    expect(data.lessons[0]?.title).toBe('Equations');
    expect(data.goals[0]).toMatchObject({ currentScore: 70, careerTitle: null });
    expect(data.topics).toEqual([{ id: 't1', title: 'Algebra', latestScore: 70 }]);
  });
  it('returns empty states when the learner has no progress', async () => {
    for (let i = 0; i < 4; i++) store.from.mockReturnValueOnce(resultChain({ data: [] }));
    await expect(getProgress(10)).resolves.toEqual({
      results: [],
      lessons: [],
      goals: [],
      topics: [],
    });
  });
  it('fails closed when any progress query fails', async () => {
    const failure = new Error('query failed');
    store.from
      .mockReturnValueOnce(resultChain({ error: failure }))
      .mockReturnValueOnce(resultChain({ data: [] }))
      .mockReturnValueOnce(resultChain({ data: [] }))
      .mockReturnValueOnce(resultChain({ data: [] }));
    await expect(getProgress(10)).rejects.toBe(failure);
  });
  it('creates and cancels only active goals and surfaces database errors', async () => {
    const input = { title: 'Reach 80%', topicId: 't1', targetScore: 80, targetDate: '2027-01-03' };
    store.from.mockReturnValueOnce(resultChain({ data: { id: 'g' } }));
    await expect(createGoal(input)).resolves.toBeUndefined();
    store.from.mockReturnValueOnce(resultChain({}));
    await expect(cancelGoal('g')).resolves.toBeUndefined();
    const failure = new Error('denied');
    store.from.mockReturnValueOnce(resultChain({ error: failure }));
    await expect(createGoal(input)).rejects.toBe(failure);
    store.from.mockReturnValueOnce(resultChain({ error: failure }));
    await expect(cancelGoal('g')).rejects.toBe(failure);
  });
});
