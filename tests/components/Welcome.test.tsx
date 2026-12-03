import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { Welcome } from '../../src/pages/Welcome';

it('T-S1-1 shows the welcome copy and links to sign up, log in and the Privacy Notice', () => {
  render(
    <MemoryRouter>
      <Welcome />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: 'Learn smarter. Grow further.' })).toBeVisible();
  expect(
    screen.getByText('Find what you need to practise, build your skills and explore your future.'),
  ).toBeVisible();
  expect(screen.getByRole('link', { name: 'Create account' })).toHaveAttribute('href', '/sign-up');
  expect(screen.getByRole('link', { name: 'Log in' })).toHaveAttribute('href', '/log-in');
  fireEvent.click(screen.getByRole('button', { name: 'Privacy Notice' }));
  expect(screen.getByRole('dialog', { name: 'Privacy Notice' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog', { name: 'Privacy Notice' })).not.toBeInTheDocument();
});

it('T-S1-2 shows the retry error, offline banner and deletion toast states', () => {
  render(
    <MemoryRouter>
      <Welcome error offline toast="Your account has been deleted." />
    </MemoryRouter>,
  );
  expect(screen.getByText('Something went wrong. Try again.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
  expect(screen.getByText('Your account has been deleted.')).toHaveAttribute('role', 'status');
});
