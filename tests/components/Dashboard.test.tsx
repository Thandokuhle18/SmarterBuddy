import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { Dashboard } from '../../src/features/lessons/Dashboard';

const topic = {
  id: 'topic-1',
  lessonId: 'lesson-1',
  subject: 'Mathematics',
  title: 'Solving linear equations',
  level: 'Needs practice' as const,
  studyState: 'lesson-needed' as const,
};

describe('Dashboard', () => {
  it('shows the learner topics and empty Up next message', () => {
    render(
      <MemoryRouter>
        <Dashboard
          name="Naledi"
          grade={10}
          data={{ topics: [topic], goals: [], upNext: null }}
          onRetry={vi.fn()}
        />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: 'Your topics' })).toBeVisible();
    expect(
      screen.getByText(
        'Your learning journey starts here. Pick a topic below and start with its lesson.',
      ),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Start lesson' })).toHaveAttribute(
      'href',
      '/lesson/lesson-1',
    );
    expect(screen.getByText('You have no goals yet.')).toBeVisible();
  });

  it('shows the empty grade message and retryable load errors', () => {
    const { rerender } = render(
      <MemoryRouter>
        <Dashboard
          name="Thando"
          grade={12}
          data={{ topics: [], goals: [], upNext: null }}
          onRetry={vi.fn()}
        />
      </MemoryRouter>,
    );
    expect(screen.getByText('No quizzes for your grade yet. Check back later.')).toBeVisible();
    const onRetry = vi.fn();
    rerender(
      <MemoryRouter>
        <Dashboard name="Thando" grade={12} data={null} error onRetry={onRetry} />
      </MemoryRouter>,
    );
    expect(screen.getByText('We could not load your dashboard. Try again.')).toBeVisible();
  });
});
