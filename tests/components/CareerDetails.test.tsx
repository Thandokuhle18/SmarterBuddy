import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { CareerDetails } from '../../src/features/careers/CareerDetails';

const career = {
  id: 'c',
  title: 'Software Developer',
  field: 'Technology',
  description: 'Designs, tests, and builds software applications.',
  responsibilities: 'Writes clean code. Tests software.',
  relevantSubjects: 'Mathematics; Information Technology (where offered)',
  qualifications: 'A relevant certificate, diploma or degree.',
  alternativeRoutes: 'Coding bootcamps and apprenticeships.',
  sourceUrl: 'https://institution.example/admissions',
  lastVerifiedAt: '2026-10-20',
};

it('shows career details, source, qualification sections and create-goal action', () => {
  const create = vi.fn();
  const back = vi.fn();
  render(
    <MemoryRouter>
      <CareerDetails
        career={career}
        loading={false}
        error={false}
        offline={false}
        onRetry={vi.fn()}
        onBack={back}
        onCreateGoal={create}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: 'Software Developer' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'What you would do' })).toBeVisible();
  expect(screen.getByRole('heading', { name: 'School subjects that help' })).toBeVisible();
  expect(
    screen.getByRole('heading', { name: 'Typical qualifications and study routes' }),
  ).toBeVisible();
  expect(screen.getByRole('heading', { name: 'Other routes' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Back' }));
  expect(back).toHaveBeenCalledOnce();
  expect(screen.getByRole('link', { name: 'Published admission requirements' })).toHaveAttribute(
    'rel',
    'noopener noreferrer',
  );
  expect(
    screen.getByText(
      'Requirements vary between institutions. Smarter Buddy cannot promise admission or a job.',
    ),
  ).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Create goal' }));
  expect(create).toHaveBeenCalledWith(career);
});

it('warns when stale, hides the warning when recent, and never links unsafe source URLs', () => {
  const { rerender } = render(
    <MemoryRouter>
      <CareerDetails
        career={{
          ...career,
          lastVerifiedAt: '2024-10-20',
          sourceUrl: 'javascript:alert(1)',
          alternativeRoutes: null,
        }}
        loading={false}
        error={false}
        offline={false}
        onRetry={vi.fn()}
        onBack={vi.fn()}
        onCreateGoal={vi.fn()}
      />
    </MemoryRouter>,
  );
  expect(
    screen.getByText(
      'Some requirements have not been verified recently. Confirm them with the institution before making a decision.',
    ),
  ).toBeVisible();
  expect(screen.queryByRole('heading', { name: 'Other routes' })).not.toBeInTheDocument();
  expect(
    screen.queryByRole('link', { name: 'Published admission requirements' }),
  ).not.toBeInTheDocument();
  rerender(
    <MemoryRouter>
      <CareerDetails
        career={{ ...career, lastVerifiedAt: '2026-10-20' }}
        loading={false}
        error={false}
        offline={false}
        onRetry={vi.fn()}
        onBack={vi.fn()}
        onCreateGoal={vi.fn()}
      />
    </MemoryRouter>,
  );
  expect(
    screen.queryByText(/Some requirements have not been verified recently/),
  ).not.toBeInTheDocument();
});

it('renders loading, retryable error and removed-career states', () => {
  const retry = vi.fn();
  const { rerender } = render(
    <MemoryRouter>
      <CareerDetails
        career={null}
        loading
        onRetry={retry}
        onBack={vi.fn()}
        onCreateGoal={vi.fn()}
      />
    </MemoryRouter>,
  );
  expect(screen.getByLabelText('Loading career details')).toBeVisible();
  rerender(
    <MemoryRouter>
      <CareerDetails
        career={null}
        loading={false}
        error
        onRetry={retry}
        onBack={vi.fn()}
        onCreateGoal={vi.fn()}
      />
    </MemoryRouter>,
  );
  expect(screen.getByText('We could not load this career. Try again.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledOnce();
  rerender(
    <MemoryRouter>
      <CareerDetails
        career={null}
        loading={false}
        error={false}
        onRetry={retry}
        onBack={vi.fn()}
        onCreateGoal={vi.fn()}
      />
    </MemoryRouter>,
  );
  expect(screen.getByText('This career is no longer available.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Back to careers' })).toHaveAttribute('href', '/careers');
});
