import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { ErrorBoundary } from '../../src/components/ErrorBoundary';

it('T-C-19 shows the retry state after a child crashes without logging private data', () => {
  const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
  function Broken(): never {
    throw new Error('render failed');
  }
  render(
    <ErrorBoundary>
      <Broken />
    </ErrorBoundary>,
  );
  expect(screen.getByText('Something went wrong. Try again.')).toBeVisible();
  expect(log.mock.calls.flat().join(' ')).not.toContain('learner@example.com');
  log.mockRestore();
});
