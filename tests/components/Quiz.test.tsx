import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Quiz } from '../../src/features/quizzes/Quiz';

const data = {
  topic: { id: 'topic', subject: 'Mathematics', title: 'Solving linear equations' },
  questions: Array.from({ length: 10 }, (_, index) => ({
    id: `q${index + 1}`,
    text: `Question ${index + 1}?`,
    options: ['x = 2', 'x = 4', 'x = 6', 'x = 8'],
  })),
};
const onSubmit = vi
  .fn()
  .mockResolvedValue({ attemptId: 'attempt', score: 50, correctCount: 5, previousScore: null });
function view(props: Partial<React.ComponentProps<typeof Quiz>> = {}) {
  return render(
    <MemoryRouter>
      <Quiz quiz={data} onSubmit={onSubmit} onLeave={vi.fn()} {...props} />
    </MemoryRouter>,
  );
}

describe('S7 Quiz', () => {
  it('shows one of ten questions, hides Previous on the first and keeps choices while moving', () => {
    view();
    expect(screen.getByText('Question 1 of 10')).toBeVisible();
    expect(screen.queryByRole('button', { name: 'Previous' })).not.toBeInTheDocument();
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '10');
    fireEvent.click(screen.getByLabelText('B. x = 4'));
    fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Previous' }));
    expect(screen.getByLabelText('B. x = 4')).toBeChecked();
  });

  it('links unanswered question numbers and does not submit until all are answered', () => {
    view();
    for (let i = 0; i < 9; i += 1) fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    fireEvent.click(screen.getByRole('button', { name: 'Submit quiz' }));
    expect(
      screen.getByText('Please answer the remaining questions before submitting.'),
    ).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Question 1' }));
    expect(screen.getByText('Question 1 of 10')).toBeVisible();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits ten answers and exposes a retry without losing them after failure', async () => {
    onSubmit.mockRejectedValueOnce(new Error('network'));
    view();
    for (let i = 0; i < 10; i += 1) {
      fireEvent.click(screen.getByLabelText('A. x = 2'));
      if (i < 9) fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    }
    fireEvent.click(screen.getByRole('button', { name: 'Submit quiz' }));
    expect(await screen.findByText('We could not submit your quiz. Try again.')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Try again' })).toBeEnabled();
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('button', { name: 'Submit quiz' })).toBeVisible();
    expect(onSubmit).toHaveBeenCalledTimes(2);
    expect(onSubmit.mock.calls[1]?.[0]).toHaveLength(10);
  });

  it('keeps answers but disables submission offline', () => {
    view({ offline: true });
    expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
    for (let i = 0; i < 9; i += 1) fireEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(screen.getByRole('button', { name: 'Submit quiz' })).toBeDisabled();
  });

  it('shows the lesson-first lock and a direct lesson action', () => {
    view({ quiz: null, error: true, lockedLessonId: 'lesson-1' });
    expect(screen.getByText('Study the lesson before taking this quiz.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Go to lesson' })).toHaveAttribute(
      'href',
      '/lesson/lesson-1',
    );
  });

  it('shows load, load-error and unavailable states', () => {
    const { rerender } = view({ quiz: null, loading: true });
    expect(screen.getByLabelText('Loading quiz')).toBeVisible();
    rerender(
      <MemoryRouter>
        <Quiz quiz={null} error onRetry={vi.fn()} onSubmit={onSubmit} onLeave={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.getByText('We could not load this quiz. Try again.')).toBeVisible();
    rerender(
      <MemoryRouter>
        <Quiz quiz={null} onSubmit={onSubmit} onLeave={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.getByText('This quiz is not available yet. Choose another topic.')).toBeVisible();
  });
});
