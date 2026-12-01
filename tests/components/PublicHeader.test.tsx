import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { PublicHeader } from '../../src/components/PublicHeader';

it('T-C-3 shows only the Smarter Buddy wordmark', () => {
  render(<PublicHeader />);
  expect(screen.getByText('Smarter Buddy')).toBeVisible();
  expect(screen.getByRole('banner').querySelectorAll('a,button')).toHaveLength(0);
});
