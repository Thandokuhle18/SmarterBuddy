import { act, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { Toast } from '../../src/components/Toast';

afterEach(() => vi.useRealTimers());

it('T-C-4 announces one line and disappears after three seconds', () => {
  vi.useFakeTimers();
  render(<Toast message="Your account has been deleted." />);
  expect(screen.getByRole('status')).toHaveTextContent('Your account has been deleted.');
  expect(screen.getByRole('status')).toHaveClass('whitespace-nowrap');
  act(() => vi.advanceTimersByTime(3000));
  expect(screen.queryByRole('status')).not.toBeInTheDocument();
});
