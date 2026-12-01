import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Banner } from '../../src/components/Banner';

it('T-C-5 shows its information until it is unmounted', () => {
  const { unmount } = render(
    <Banner message="Check your email and tap the link to verify your account." />,
  );
  expect(
    screen.getByText('Check your email and tap the link to verify your account.'),
  ).toBeVisible();
  unmount();
  expect(
    screen.queryByText('Check your email and tap the link to verify your account.'),
  ).not.toBeInTheDocument();
});
