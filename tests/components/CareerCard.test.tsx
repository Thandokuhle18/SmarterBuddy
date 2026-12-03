import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { CareerCard } from '../../src/features/careers/CareerCard';

it('shows title, field, short description and a whole-card details link', () => {
  render(
    <MemoryRouter>
      <CareerCard
        career={{
          id: 'c',
          title: 'Software Developer',
          field: 'Technology',
          description: 'Designs and builds software applications.',
          lastVerifiedAt: '2026-10-20',
        }}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: /Learn more/i })).toHaveAttribute('href', '/career/c');
  expect(screen.getByText('Technology')).toBeVisible();
  expect(screen.getByText('Designs and builds software applications.')).toBeVisible();
});
