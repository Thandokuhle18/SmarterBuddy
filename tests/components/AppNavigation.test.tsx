import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { AppHeader } from '../../src/components/AppHeader';
import { TabBar } from '../../src/components/TabBar';

it('T-C-11 opens the account menu from its labeled control', () => {
  render(
    <MemoryRouter>
      <AppHeader />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Account menu' }));
  expect(screen.getByRole('complementary', { name: 'Account menu' })).toBeVisible();
});
it('T-C-12 shows Home, Progress and Careers navigation and supports hidden state', () => {
  const { rerender } = render(
    <MemoryRouter>
      <TabBar active="Home" />
    </MemoryRouter>,
  );
  expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  expect(screen.getByRole('link', { name: /Home/ })).toHaveClass('is-active');
  expect(screen.getByRole('link', { name: /Progress/ })).toBeVisible();
  expect(screen.getByRole('link', { name: /Careers/ })).toBeVisible();
  rerender(
    <MemoryRouter>
      <TabBar hidden />
    </MemoryRouter>,
  );
  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
});
