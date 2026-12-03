import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TopicCard } from '../../src/components/TopicCard';
import type { StudyState } from '../../src/lib/rules/studyState';

const topic = {
  id: 'topic-1',
  lessonId: 'lesson-1',
  subject: 'Mathematics',
  title: 'Solving linear equations',
  level: 'Developing' as const,
  studyState: 'lesson-needed' as const,
};

function renderCard(studyState: StudyState) {
  return render(
    <MemoryRouter>
      <TopicCard topic={{ ...topic, studyState }} />
    </MemoryRouter>,
  );
}

describe('TopicCard', () => {
  it('shows the subject, topic, level and start lesson action', () => {
    renderCard('lesson-needed');
    expect(screen.getByText('Mathematics')).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Solving linear equations' })).toBeVisible();
    expect(screen.getByText('Developing')).toBeVisible();
    expect(screen.getByText('Study the lesson first.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Start lesson' })).toHaveAttribute(
      'href',
      '/lesson/lesson-1',
    );
  });

  it('shows Not started when the learner has no quiz result', () => {
    render(
      <MemoryRouter>
        <TopicCard topic={{ ...topic, level: null }} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Not started')).toBeVisible();
  });

  it('shows study again before another try after a score below 80 percent', () => {
    renderCard('study-again');
    expect(screen.getByText('Study the lesson again before your next try.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Study lesson again' })).toHaveAttribute(
      'href',
      '/lesson/lesson-1',
    );
  });

  it('offers Start quiz or Retake quiz when study is complete', () => {
    const { rerender } = renderCard('quiz-ready');
    expect(screen.getByRole('link', { name: 'Start quiz' })).toHaveAttribute(
      'href',
      '/quiz/topic-1',
    );
    rerender(
      <MemoryRouter>
        <TopicCard topic={{ ...topic, studyState: 'retake-ready' }} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Retake quiz' })).toHaveAttribute(
      'href',
      '/quiz/topic-1',
    );
  });

  it('disables quiz navigation while offline when questions have not been loaded', () => {
    render(
      <MemoryRouter>
        <TopicCard topic={{ ...topic, studyState: 'quiz-ready' }} offline />
      </MemoryRouter>,
    );
    expect(screen.queryByRole('link', { name: 'Start quiz' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Start quiz' })).toBeDisabled();
  });
});
