import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { CareerExplorer } from '../../src/features/careers/CareerExplorer';

const careers = [
  {
    id: '1',
    title: 'Software Developer',
    field: 'Technology',
    description: 'Builds apps.',
    lastVerifiedAt: '2026-10-20',
  },
  {
    id: '2',
    title: 'Registered Nurse',
    field: 'Health',
    description: 'Cares for patients.',
    lastVerifiedAt: '2026-10-20',
  },
];
function view(props: Partial<React.ComponentProps<typeof CareerExplorer>> = {}) {
  return render(
    <MemoryRouter>
      <CareerExplorer
        careers={careers}
        loading={false}
        error={false}
        offline={false}
        onRetry={vi.fn()}
        {...props}
      />
    </MemoryRouter>,
  );
}

it('filters by title and related field as the learner types', () => {
  view();
  fireEvent.change(screen.getByPlaceholderText('Search careers or interests'), {
    target: { value: 'health' },
  });
  expect(screen.getByRole('link', { name: /Registered Nurse/ })).toBeVisible();
  expect(screen.queryByRole('link', { name: /Software Developer/ })).not.toBeInTheDocument();
});
it('shows empty-search and empty-catalogue guidance', () => {
  view();
  fireEvent.change(screen.getByPlaceholderText('Search careers or interests'), {
    target: { value: 'astronaut' },
  });
  expect(screen.getByText('No careers found. Try another search.')).toBeVisible();
  view({ careers: [] });
  expect(screen.getByText('There are no careers to show yet. Check back later.')).toBeVisible();
});
it('shows three loading placeholders, retries errors and exposes the offline banner', () => {
  const retry = vi.fn();
  const { rerender } = view({ loading: true });
  expect(screen.getByLabelText('Loading careers').children).toHaveLength(3);
  rerender(
    <MemoryRouter>
      <CareerExplorer careers={[]} loading={false} error offline={false} onRetry={retry} />
    </MemoryRouter>,
  );
  expect(screen.getByText('We could not load careers. Try again.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledOnce();
  rerender(
    <MemoryRouter>
      <CareerExplorer careers={careers} loading={false} error={false} offline onRetry={retry} />
    </MemoryRouter>,
  );
  expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
});
