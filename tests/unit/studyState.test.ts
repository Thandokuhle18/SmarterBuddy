import { describe, expect, it } from 'vitest';
import { studyState } from '../../src/lib/rules/studyState';

describe('studyState', () => {
  it('requires the lesson when there is no completion', () => {
    expect(studyState({ completedAt: null, latestAttempt: null })).toBe('lesson-needed');
  });

  it('makes the quiz ready after a completion with no previous attempt', () => {
    expect(studyState({ completedAt: '2026-10-14T10:00:00Z', latestAttempt: null })).toBe(
      'quiz-ready',
    );
  });

  it('requires a new study round after an attempt below 80 percent', () => {
    expect(
      studyState({
        completedAt: '2026-10-14T10:00:00Z',
        latestAttempt: { score: 70, createdAt: '2026-10-15T10:00:00Z' },
      }),
    ).toBe('study-again');
  });

  it('makes the quiz ready when the lesson was completed after a score below 80 percent', () => {
    expect(
      studyState({
        completedAt: '2026-10-16T10:00:00Z',
        latestAttempt: { score: 70, createdAt: '2026-10-15T10:00:00Z' },
      }),
    ).toBe('quiz-ready');
  });

  it('allows a retake without studying again after a score of 80 percent or more', () => {
    expect(
      studyState({
        completedAt: '2026-10-14T10:00:00Z',
        latestAttempt: { score: 80, createdAt: '2026-10-15T10:00:00Z' },
      }),
    ).toBe('retake-ready');
  });
});
