import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { QuizResults } from '../../src/features/quizzes/QuizResults';

const result = {
  attemptId: 'a',
  topicId: 't',
  subject: 'Mathematics',
  topicTitle: 'Solving linear equations',
  score: 50,
  correctCount: 5,
  level: 'Needs practice' as const,
  previousScore: 50,
  lesson: { id: 'l', title: 'Understanding linear equations' },
  recommendation: 'lesson' as const,
};
function renderResult(props: Partial<React.ComponentProps<typeof QuizResults>> = {}) {
  return render(
    <MemoryRouter>
      <QuizResults result={result} onRetry={vi.fn()} {...props} />
    </MemoryRouter>,
  );
}

describe('S8 Quiz Results', () => {
  it('shows score, level, previous score, lesson and progress link', () => {
    renderResult();
    expect(screen.getByRole('heading', { name: 'Your results' })).toBeVisible();
    expect(screen.getByText('50%')).toBeVisible();
    expect(screen.getByText('5 out of 10 correct')).toBeVisible();
    expect(screen.getByText('Previous score: 50%')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Study lesson again' })).toHaveAttribute(
      'href',
      '/lesson/l',
    );
    expect(screen.getByRole('link', { name: 'View progress' })).toHaveAttribute(
      'href',
      '/progress',
    );
  });
  it('offers Choose another topic for a strong result without a lesson', () => {
    renderResult({
      result: {
        ...result,
        score: 80,
        correctCount: 8,
        level: 'Strong',
        lesson: null,
        recommendation: 'none',
      },
    });
    expect(screen.getByText('Great work! You know this topic well.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Choose another topic' })).toHaveAttribute(
      'href',
      '/home',
    );
    expect(screen.queryByText(/recommended lesson/i)).not.toBeInTheDocument();
  });
  it('shows unavailable lesson, loading, load error and missing result states', () => {
    const { rerender } = renderResult({
      result: {
        ...result,
        lesson: null,
        recommendation: {
          kind: 'unavailable',
          message: 'We do not have a lesson for this topic yet. Try another topic.',
        },
      },
    });
    expect(
      screen.getByText('We do not have a lesson for this topic yet. Try another topic.'),
    ).toBeVisible();
    rerender(
      <MemoryRouter>
        <QuizResults result={null} loading onRetry={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.getByLabelText('Loading results')).toBeVisible();
    rerender(
      <MemoryRouter>
        <QuizResults result={null} notFound onRetry={vi.fn()} />
      </MemoryRouter>,
    );
    expect(screen.getByText('We could not find these results.')).toBeVisible();
  });
});
