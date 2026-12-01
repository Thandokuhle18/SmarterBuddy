import { act, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it } from 'vitest';
import { App } from '../../src/App';

it('T-S1-2 shows and clears the offline banner when browser connectivity changes', () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );
  expect(
    screen.queryByText('You are offline. Check your connection and try again.'),
  ).not.toBeInTheDocument();
  act(() => window.dispatchEvent(new Event('offline')));
  expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
  act(() => window.dispatchEvent(new Event('online')));
  expect(
    screen.queryByText('You are offline. Check your connection and try again.'),
  ).not.toBeInTheDocument();
});
