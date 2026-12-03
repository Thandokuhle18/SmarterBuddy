import { describe, expect, it } from 'vitest';
import { getUpNext } from '../../src/lib/rules/upNext';

const candidate = (
  id: string,
  attemptedAt: string,
  score: number,
  completedAt: string | null = null,
  grade = 10,
) => ({
  topicId: id,
  lessonId: `lesson-${id}`,
  title: `Lesson ${id}`,
  topicTitle: `Topic ${id}`,
  score,
  attemptedAt,
  completedAt,
  grade,
});

describe('up next selection', () => {
  it('picks the most recent below-80 attempt without a later lesson completion for this grade', () => {
    expect(
      getUpNext(
        [
          candidate('old', '2026-01-01', 50),
          candidate('completed', '2026-01-02', 50, '2026-01-03'),
          candidate('strong', '2026-01-04', 80),
          candidate('other-grade', '2026-01-05', 20, null, 9),
          candidate('latest', '2026-01-06', 70),
        ],
        10,
      ),
    ).toMatchObject({ lessonId: 'lesson-latest', topicTitle: 'Topic latest' });
  });
  it('returns no recommendation when no eligible topic remains', () => {
    expect(
      getUpNext(
        [candidate('strong', '2026-01-01', 80), candidate('done', '2026-01-02', 40, '2026-01-03')],
        10,
      ),
    ).toBeNull();
  });
});
