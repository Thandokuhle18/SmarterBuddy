import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { Dashboard } from '../../src/features/lessons/Dashboard';

it('shows goal targets and the careers entry point on the dashboard', () => {
  render(
    <MemoryRouter>
      <Dashboard
        name="Naledi"
        grade={10}
        loading={false}
        error={false}
        onRetry={vi.fn()}
        data={{
          topics: [],
          goals: [
            {
              id: 'g',
              title: 'Reach 80%',
              targetScore: 80,
              targetDate: '2026-11-30',
              currentScore: 70,
            },
          ],
          upNext: null,
        }}
      />
    </MemoryRouter>,
  );
  expect(screen.getByText('Target: 80% by 30 Nov 2026')).toBeVisible();
  expect(screen.getByText('Now: 70%')).toBeVisible();
  expect(screen.getByRole('link', { name: 'See all goals' })).toHaveAttribute('href', '/progress');
  expect(screen.getByRole('link', { name: 'Explore careers' })).toHaveAttribute('href', '/careers');
});
