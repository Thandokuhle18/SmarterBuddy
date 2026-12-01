import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ErrorMessage } from '../../src/components/ErrorMessage';

it('T-C-9 shows the exact retry message and invokes retry', () => {
  const retry = vi.fn();
  render(<ErrorMessage onRetry={retry} />);
  expect(screen.getByText('Something went wrong. Try again.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(retry).toHaveBeenCalledOnce();
});
