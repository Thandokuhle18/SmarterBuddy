import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { QuizHeader } from '../../src/features/quizzes/QuizHeader';

it('shows the back action and topic context', () => {
  render(
    <QuizHeader subject="Mathematics" topicTitle="Solving linear equations" onBack={vi.fn()} />,
  );
  expect(screen.getByRole('button', { name: 'Leave quiz' })).toBeVisible();
  expect(screen.getByText('Mathematics ? Solving linear equations')).toBeVisible();
});
