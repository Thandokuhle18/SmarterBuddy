import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { TopicCard } from '../../src/components/TopicCard';

const topic = {
  id: 'topic-1',
  lessonId: 'lesson-1',
  subject: 'Mathematics',
  title: 'Solving linear equations',
  level: 'Developing' as const,
  studyState: 'lesson-needed' as const,
};

function renderCard(studyState: typeof topic.studyState) {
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
    expect(screen.getByRole('link', { name: 'Start quiz' })).toHaveAttribute('href', '/quiz/topic-1');
    rerender(
      <MemoryRouter>
        <TopicCard topic={{ ...topic, studyState: 'retake-ready' }} />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: 'Retake quiz' })).toHaveAttribute('href', '/quiz/topic-1');
  });
});
