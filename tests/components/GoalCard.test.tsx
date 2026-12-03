import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { GoalCard } from '../../src/features/progress/GoalCard';

it('shows goal progress and allows cancellation only while active', () => {
  const goal = {
    id: 'g',
    title: 'Reach 80%',
    topicTitle: 'Algebra',
    targetScore: 80,
    targetDate: '2026-11-30',
    currentScore: 70,
    status: 'Active' as const,
    careerTitle: null,
  };
  const cancel = vi.fn();
  const { rerender } = render(<GoalCard goal={goal} onCancel={cancel} />);
  expect(screen.getByText('Target: 80% by 30 Nov 2026')).toBeVisible();
  expect(screen.getByText('Now: 70%')).toBeVisible();
  screen.getByRole('button', { name: 'Cancel goal' }).click();
  expect(cancel).toHaveBeenCalledWith('g');
  rerender(<GoalCard goal={{ ...goal, status: 'Completed' }} onCancel={cancel} />);
  expect(screen.queryByRole('button', { name: 'Cancel goal' })).not.toBeInTheDocument();
});
