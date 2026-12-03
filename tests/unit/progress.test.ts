import { describe, expect, it } from 'vitest';
import { buildTopicProgress } from '../../src/lib/rules/progress';

describe('topic progress', () => {
  it('uses latest and previous attempts without averaging and retains earlier-grade topics', () => {
    expect(
      buildTopicProgress([
        {
          topicId: 'a',
          title: 'Algebra',
          subject: 'Maths',
          grade: 9,
          score: 50,
          createdAt: '2026-01-01',
        },
        {
          topicId: 'a',
          title: 'Algebra',
          subject: 'Maths',
          grade: 9,
          score: 70,
          createdAt: '2026-02-01',
        },
        {
          topicId: 'b',
          title: 'Cells',
          subject: 'Science',
          grade: 10,
          score: 80,
          createdAt: '2026-03-01',
        },
      ]),
    ).toEqual([
      {
        topicId: 'a',
        title: 'Algebra',
        subject: 'Maths',
        grade: 9,
        latestScore: 70,
        previousScore: 50,
        level: 'Developing',
      },
      {
        topicId: 'b',
        title: 'Cells',
        subject: 'Science',
        grade: 10,
        latestScore: 80,
        previousScore: null,
        level: 'Strong',
      },
    ]);
  });
});
