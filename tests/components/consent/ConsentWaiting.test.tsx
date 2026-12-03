import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { ConsentWaiting } from '../../../src/features/consent/ConsentWaiting';

it('T-US3-1 shows pending consent and offers resend and details', () => {
  const resend = vi.fn();
  const details = vi.fn();
  render(
    <MemoryRouter>
      <ConsentWaiting
        status="Pending"
        guardianEmail="lerato.khumalo@example.com"
        onResend={resend}
        onDetails={details}
      />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: 'Waiting for your guardian' })).toBeVisible();
  expect(
    screen.getByText(
      'We emailed l***@example.com. Your guardian must give consent before you can use Smarter Buddy.',
    ),
  ).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Resend email' }));
  fireEvent.click(screen.getByRole('button', { name: 'Change guardian details' }));
  expect(resend).toHaveBeenCalledOnce();
  expect(details).toHaveBeenCalledOnce();
  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
});

it.each([
  [
    'Declined',
    'Your guardian declined consent',
    'You cannot use Smarter Buddy with this account unless your guardian gives consent.',
  ],
  ['Expired', 'The consent link has expired', 'Ask your guardian to use the new link we send.'],
] as const)('T-EDGE-8 renders the %s state with a new request action', (status, heading, text) => {
  const details = vi.fn();
  render(
    <MemoryRouter>
      <ConsentWaiting status={status} guardianEmail="" onResend={vi.fn()} onDetails={details} />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: heading })).toBeVisible();
  expect(screen.getByText(text)).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Send a new request' }));
  expect(details).toHaveBeenCalledOnce();
});
