import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { OfflineBanner } from '../../src/components/OfflineBanner';

afterEach(() => {
  vi.stubGlobal('navigator', window.navigator);
});

it('T-C-6 shows the exact message offline and hides online', () => {
  vi.stubGlobal('navigator', { ...window.navigator, onLine: false });
  const { rerender } = render(<OfflineBanner />);
  expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
  vi.stubGlobal('navigator', { ...window.navigator, onLine: true });
  rerender(<OfflineBanner />);
  expect(
    screen.queryByText('You are offline. Check your connection and try again.'),
  ).not.toBeInTheDocument();
});
