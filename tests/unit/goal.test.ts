import { afterEach, describe, expect, it, vi } from 'vitest';
import { validateGoal } from '../../src/lib/rules/goal';

describe('goal validation', () => {
  afterEach(() => vi.useRealTimers());
  it('requires a title, topic, target above latest and a date within 365 days', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-10-14T12:00:00Z'));
    expect(
      validateGoal({
        title: '',
        topicId: '',
        targetScore: 70,
        targetDate: '',
        latestScore: 70,
        activeCount: 0,
      }),
    ).toMatchObject({
      title: 'Enter a title of 1 to 100 characters.',
      topic: 'Choose a topic.',
      targetScore: 'Choose a target above your latest score of 70%.',
      targetDate: 'Choose today’s date or a later date.',
    });
    expect(
      validateGoal({
        title: 'Reach 90%',
        topicId: 'topic',
        targetScore: 90,
        targetDate: '2026-10-14',
        latestScore: 70,
        activeCount: 0,
      }),
    ).toEqual({});
    expect(
      validateGoal({
        title: 'x'.repeat(101),
        topicId: 'topic',
        targetScore: 90,
        targetDate: '2027-10-15',
        latestScore: 70,
        activeCount: 0,
      }).targetDate,
    ).toBe('Choose a date within the next year.');
  });
  it('limits active goals to five', () => {
    expect(
      validateGoal({
        title: 'Goal',
        topicId: 'topic',
        targetScore: 80,
        targetDate: '2026-10-14',
        latestScore: 70,
        activeCount: 5,
      }).limit,
    ).toBe('You can have up to 5 active goals. Cancel or complete one first.');
  });
  it('rejects out-of-step targets and titles outside the length limit', () => {
    const errors = validateGoal({
      title: 'x'.repeat(101),
      topicId: 'topic',
      targetScore: 85,
      targetDate: '2027-01-01',
      latestScore: 70,
      activeCount: 0,
    });
    expect(errors.title).toBe('Enter a title of 1 to 100 characters.');
    expect(errors.targetScore).toBe('Choose a target above your latest score of 70%.');
  });
});
