import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { EmptyState } from '../../src/components/EmptyState';

it('T-C-8 shows illustration and message with an optional working action', () => {
  const action = vi.fn();
  render(<EmptyState message="Nothing here yet." actionLabel="Start" onAction={action} />);
  expect(screen.getByRole('img')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Start' }));
  expect(action).toHaveBeenCalledOnce();
});
