import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { Progress } from '../../src/features/progress/Progress';
import type { ProgressData } from '../../src/features/progress/api';

const data: ProgressData = {
  results: [
    {
      topicId: 't',
      title: 'Linear equations',
      subject: 'Maths',
      grade: 10,
      latestScore: 70,
      previousScore: 50,
      level: 'Developing',
    },
  ],
  lessons: [
    { id: 'l', title: 'Understanding linear equations', completedAt: '2026-10-14T10:00:00Z' },
  ],
  goals: [
    {
      id: 'g',
      title: 'Reach 80% in linear equations',
      topicTitle: 'Solving linear equations',
      targetScore: 80,
      targetDate: '2026-11-30',
      currentScore: 70,
      status: 'Active',
      careerTitle: 'Software Engineer',
    },
  ],
  topics: [{ id: 't', title: 'Solving linear equations', latestScore: 70 }],
};
function renderProgress(overrides: Partial<React.ComponentProps<typeof Progress>> = {}) {
  const props: React.ComponentProps<typeof Progress> = {
    name: 'Naledi',
    grade: 10,
    data,
    loading: false,
    error: false,
    offline: false,
    onRetry: vi.fn(),
    onSave: vi.fn().mockResolvedValue(undefined),
    onCancel: vi.fn().mockResolvedValue(undefined),
    ...overrides,
  };
  return {
    ...render(
      <MemoryRouter>
        <Progress {...props} />
      </MemoryRouter>,
    ),
    props,
  };
}

it('renders score history, completed lesson date, and goal status and cancellation', () => {
  const { props } = renderProgress();
  expect(screen.getByRole('heading', { name: 'Your progress' })).toBeVisible();
  expect(screen.getByText('Previous: 50%')).toBeVisible();
  expect(screen.getByText('Understanding linear equations')).toBeVisible();
  expect(screen.getByText('14 Oct 2026')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Cancel goal' }));
  expect(props.onCancel).toHaveBeenCalledWith('g');
});

it('shows empty results and goal guidance and opens the goal form', () => {
  renderProgress({ data: { results: [], lessons: [], goals: [], topics: [] } });
  expect(screen.getByText('Complete your first quiz to see your progress.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Go to topics' })).toHaveAttribute('href', '/home');
  expect(screen.getByText('You have no goals yet. Create your first goal.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Create goal' }));
  expect(screen.getByRole('heading', { name: 'Create a goal' })).toBeVisible();
});

it('preserves goal form values when saving fails and disables save offline', async () => {
  renderProgress({ onSave: vi.fn().mockRejectedValue(new Error('denied')) });
  fireEvent.click(screen.getByRole('button', { name: 'Create goal' }));
  fireEvent.change(screen.getByLabelText('Goal title'), { target: { value: 'Reach 90%' } });
  fireEvent.change(screen.getByLabelText('Topic'), { target: { value: 't' } });
  fireEvent.change(screen.getByLabelText('Target score'), { target: { value: '90' } });
  fireEvent.change(screen.getByLabelText('Target date'), { target: { value: '2027-01-03' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save goal' }));
  expect(await screen.findByText('We could not save your goal. Try again.')).toBeVisible();
  expect(screen.getByLabelText('Goal title')).toHaveValue('Reach 90%');
  expect(screen.getByLabelText('Topic')).toHaveValue('t');
  expect(screen.getByLabelText('Target score')).toHaveValue('90');
  expect(screen.getByLabelText('Target date')).toHaveValue('2027-01-03');
});

it('keeps save disabled offline and reports a load failure with retry', () => {
  renderProgress({ offline: true });
  fireEvent.click(screen.getByRole('button', { name: 'Create goal' }));
  expect(screen.getByRole('button', { name: 'Save goal' })).toBeDisabled();
  const retry = vi.fn();
  renderProgress({ error: true, loading: false, data: null, onRetry: retry });
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledOnce();
});

it('opens with the career goal title and stores its career link', async () => {
  const onSave = vi.fn().mockResolvedValue(undefined);
  renderProgress({ initialTitle: 'Prepare for Software Developer', careerId: 'career-1', onSave });
  expect(screen.getByLabelText('Goal title')).toHaveValue('Prepare for Software Developer');
  fireEvent.change(screen.getByLabelText('Topic'), { target: { value: 't' } });
  fireEvent.change(screen.getByLabelText('Target score'), { target: { value: '90' } });
  fireEvent.change(screen.getByLabelText('Target date'), { target: { value: '2027-01-03' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save goal' }));
  expect(await screen.findByText('Your goal has been saved.')).toBeVisible();
  expect(onSave).toHaveBeenCalledWith({
    title: 'Prepare for Software Developer',
    topicId: 't',
    targetScore: 90,
    targetDate: '2027-01-03',
    careerId: 'career-1',
  });
});
