import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { LeaveQuiz } from '../../src/features/quizzes/LeaveQuiz';

it('T-M4-1 confirms discarding answers and offers stay or leave', () => {
  const onStay = vi.fn();
  const onLeave = vi.fn();
  render(<LeaveQuiz open onStay={onStay} onLeave={onLeave} />);
  expect(screen.getByRole('dialog')).toHaveTextContent(
    'Leave this quiz? Your answers will not be saved.',
  );
  fireEvent.click(screen.getByRole('button', { name: 'Stay' }));
  expect(onStay).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole('button', { name: 'Leave' }));
  expect(onLeave).toHaveBeenCalledOnce();
});
