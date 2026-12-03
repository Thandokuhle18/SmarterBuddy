import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Lesson } from '../../src/features/lessons/Lesson';

const lesson = {
  id: 'lesson-1',
  topicId: 'topic-1',
  subject: 'Mathematics',
  topicTitle: 'Solving linear equations',
  title: 'Understanding linear equations',
  content: 'An equation shows that two expressions have the same value.',
  example: 'Solve 2x + 4 = 12. Subtract 4 from both sides: 2x = 8. Divide both sides by 2: x = 4.',
  practiceQuestion: 'Solve 3x − 5 = 10.',
  startedAt: '2026-10-14T10:00:00.000Z',
  minStudySeconds: 120,
  completed: false,
  hasAttempts: false,
};

function renderLesson(props: Partial<React.ComponentProps<typeof Lesson>> = {}) {
  return render(
    <MemoryRouter>
      <Lesson
        lesson={lesson}
        onSubmitPractice={vi.fn().mockResolvedValue('x = 5')}
        onComplete={vi.fn().mockResolvedValue(undefined)}
        offline={false}
        now={Date.parse('2026-10-14T10:00:00.000Z')}
        {...props}
      />
    </MemoryRouter>,
  );
}

describe('Lesson', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the lesson sections and keeps the practice answer hidden until submitted', () => {
    renderLesson();
    expect(screen.getByRole('heading', { name: 'What to know' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Worked example' })).toBeVisible();
    expect(screen.getByRole('heading', { name: 'Try it yourself' })).toBeVisible();
    expect(screen.getByLabelText('Your answer')).toHaveAttribute(
      'placeholder',
      'Type your answer here',
    );
    expect(screen.queryByText('x = 5')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Show answer' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Mark as complete' })).toBeDisabled();
    expect(screen.getByText('Read to the end of the lesson to finish.')).toBeVisible();
  });

  it('reveals the returned practice answer and offers the matching quiz action after completion', async () => {
    const onSubmitPractice = vi.fn().mockResolvedValue('x = 5');
    const startTime = Date.parse('2026-10-14T10:00:00.000Z');
    const view = renderLesson({
      onSubmitPractice,
      now: startTime,
    });
    const reader = view.container.querySelector('.lesson-reader')!;
    Object.defineProperties(reader, {
      scrollTop: { configurable: true, value: 100 },
      clientHeight: { configurable: true, value: 100 },
      scrollHeight: { configurable: true, value: 200 },
    });
    fireEvent.scroll(reader);
    fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: 'x = 5' } });
    fireEvent.click(screen.getByRole('button', { name: 'Show answer' }));
    expect(await screen.findByText('x = 5')).toBeVisible();
    expect(onSubmitPractice).toHaveBeenCalledWith('lesson-1', 'x = 5');
    expect(screen.getByText('You can finish this lesson in 2:00.')).toBeVisible();
    expect(screen.getByRole('button', { name: 'Mark as complete' })).toBeDisabled();
    view.rerender(
      <MemoryRouter>
        <Lesson
          lesson={lesson}
          onSubmitPractice={onSubmitPractice}
          onComplete={vi.fn().mockResolvedValue(undefined)}
          offline={false}
          now={startTime + 120_000}
        />
      </MemoryRouter>,
    );
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Mark as complete' })).toBeEnabled(),
    );
    fireEvent.click(screen.getByRole('button', { name: 'Mark as complete' }));
    expect(
      await screen.findByText('Lesson completed. Now take the quiz to see what you have learnt.'),
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'Start quiz' })).toHaveAttribute(
      'href',
      '/quiz/topic-1',
    );
  });

  it('keeps actions disabled offline and shows the lesson unavailable state', () => {
    const { rerender } = renderLesson({ offline: true });
    expect(screen.getByRole('button', { name: 'Show answer' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Mark as complete' })).toBeDisabled();
    rerender(
      <MemoryRouter>
        <Lesson lesson={null} onSubmitPractice={vi.fn()} onComplete={vi.fn()} offline={false} />
      </MemoryRouter>,
    );
    expect(screen.getByText('This lesson is not available.')).toBeVisible();
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/home');
  });
});

it('shows actionable errors when practice submission or completion is rejected', async () => {
  const onSubmitPractice = vi
    .fn()
    .mockRejectedValueOnce(new Error('This lesson is not available.'));
  const view = renderLesson({ onSubmitPractice, now: Date.parse('2026-10-14T10:05:00.000Z') });
  fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: 'answer' } });
  fireEvent.click(screen.getByRole('button', { name: 'Show answer' }));
  expect(await screen.findByText('This lesson is not available.')).toBeVisible();

  const onComplete = vi.fn().mockRejectedValueOnce(new Error('server unavailable'));
  view.rerender(
    <MemoryRouter>
      <Lesson
        lesson={{ ...lesson, minStudySeconds: 0 }}
        onSubmitPractice={vi.fn().mockResolvedValue('Answer')}
        onComplete={onComplete}
        now={Date.now()}
      />
    </MemoryRouter>,
  );
  fireEvent.keyUp(screen.getByRole('region', { name: 'Lesson content' }), { key: 'End' });
  fireEvent.change(screen.getByLabelText('Your answer'), { target: { value: 'answer' } });
  fireEvent.click(screen.getByRole('button', { name: 'Show answer' }));
  expect(await screen.findByText('Answer')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Mark as complete' }));
  expect(
    await screen.findByText('We could not save your lesson progress. Try again.'),
  ).toBeVisible();
});
