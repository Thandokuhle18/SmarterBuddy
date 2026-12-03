import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { GuardianConsent } from '../../../src/features/consent/GuardianConsent';

const { mockGetConsent, mockRecordConsent } = vi.hoisted(() => ({
  mockGetConsent: vi.fn(),
  mockRecordConsent: vi.fn(),
}));
vi.mock('../../../src/features/consent/api', () => ({
  getConsentRequest: (...args: unknown[]) => mockGetConsent(...args),
  recordConsent: (...args: unknown[]) => mockRecordConsent(...args),
}));

beforeEach(() => {
  mockGetConsent.mockResolvedValue({ displayName: 'Naledi K.' });
  mockRecordConsent.mockReset();
});

it('T-US2-1 gives consent only after the guardian ticks the box', async () => {
  render(
    <MemoryRouter initialEntries={['/consent#one-time-token']}>
      <GuardianConsent />
    </MemoryRouter>,
  );
  expect(await screen.findByText('Naledi K. has asked to use Smarter Buddy.')).toBeVisible();
  const give = screen.getByRole('button', { name: 'Give consent' });
  expect(give).toBeDisabled();
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.click(give);
  await waitFor(() => expect(mockRecordConsent).toHaveBeenCalledWith('one-time-token', 'Approved'));
  expect(await screen.findByText('Thank you. Consent has been recorded.')).toBeVisible();
});

it('T-US2-2 lets the guardian decline consent', async () => {
  render(
    <MemoryRouter initialEntries={['/consent#one-time-token']}>
      <GuardianConsent />
    </MemoryRouter>,
  );
  await screen.findByText('Naledi K. has asked to use Smarter Buddy.');
  fireEvent.click(screen.getByRole('button', { name: 'Decline' }));
  await waitFor(() => expect(mockRecordConsent).toHaveBeenCalledWith('one-time-token', 'Declined'));
  expect(
    await screen.findByText(
      'You have declined. The learner will not be able to use Smarter Buddy.',
    ),
  ).toBeVisible();
});

it('T-US2-3 shows the expired message for a missing or unusable link', async () => {
  mockGetConsent.mockRejectedValueOnce(new Error('expired'));
  render(
    <MemoryRouter initialEntries={['/consent#stale']}>
      <GuardianConsent />
    </MemoryRouter>,
  );
  expect(
    await screen.findByText(
      'This link has expired or has already been used. Ask the learner to send a new request.',
    ),
  ).toBeVisible();
  expect(screen.queryByRole('button', { name: 'Give consent' })).not.toBeInTheDocument();
});

it('T-S5-2 keeps the fragment token available for the decision after removing it from the address bar', async () => {
  render(
    <MemoryRouter initialEntries={['/consent#private-token']}>
      <GuardianConsent />
    </MemoryRouter>,
  );
  await screen.findByText('Naledi K. has asked to use Smarter Buddy.');
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.click(screen.getByRole('button', { name: 'Give consent' }));
  await waitFor(() => expect(mockRecordConsent).toHaveBeenCalledWith('private-token', 'Approved'));
});
