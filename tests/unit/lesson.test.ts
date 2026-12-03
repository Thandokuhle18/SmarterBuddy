import { describe, expect, it } from 'vitest';
import { lessonRecommendation } from '../../src/lib/rules/lesson';

describe('result lesson recommendation', () => {
  it('recommends the lesson below 80 percent', () => {
    expect(lessonRecommendation(50, true)).toBe('lesson');
    expect(lessonRecommendation(79, true)).toBe('lesson');
  });
  it('does not recommend a lesson at 80 percent or higher', () => {
    expect(lessonRecommendation(80, true)).toBe('none');
    expect(lessonRecommendation(100, true)).toBe('none');
  });
  it('explains when the topic lesson is unavailable', () => {
    expect(lessonRecommendation(50, false)).toEqual({
      kind: 'unavailable',
      message: 'We do not have a lesson for this topic yet. Try another topic.',
    });
  });
});
