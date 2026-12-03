import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, expect, it, vi } from 'vitest';
import { GuardianDetails } from '../../../src/features/consent/GuardianDetails';

const { mockSend } = vi.hoisted(() => ({ mockSend: vi.fn() }));
vi.mock('../../../src/features/consent/api', () => ({ sendConsentRequest: mockSend }));

beforeEach(() => mockSend.mockReset());

it('T-M3-1 pre-fills guardian details and sends a request', async () => {
  mockSend.mockResolvedValue(undefined);
  const onSent = vi.fn();
  render(
    <GuardianDetails
      guardianName="Lerato Khumalo"
      guardianEmail="lerato.khumalo@example.com"
      learnerEmail="naledi@example.com"
      onClose={vi.fn()}
      onSent={onSent}
    />,
  );
  expect(screen.getByLabelText('Guardian’s full name')).toHaveValue('Lerato Khumalo');
  expect(screen.getByLabelText('Guardian’s email')).toHaveValue('lerato.khumalo@example.com');
  fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
  await waitFor(() => expect(onSent).toHaveBeenCalledOnce());
});

it('shows S2 validation messages for invalid guardian details', () => {
  render(
    <GuardianDetails
      guardianName="Lerato Khumalo"
      guardianEmail="lerato.khumalo@example.com"
      learnerEmail="naledi@example.com"
      onClose={vi.fn()}
      onSent={vi.fn()}
    />,
  );
  fireEvent.change(screen.getByLabelText('Guardian’s full name'), { target: { value: '' } });
  fireEvent.blur(screen.getByLabelText('Guardian’s full name'));
  expect(screen.getByText('Enter a name of 1 to 40 characters.')).toBeVisible();
});

it('validates guardian email against learner address and closes on cancel', () => {
  const onClose = vi.fn();
  render(
    <GuardianDetails
      guardianName="Guardian"
      guardianEmail="not-an-email"
      learnerEmail="naledi@example.com"
      onClose={onClose}
      onSent={vi.fn()}
    />,
  );
  fireEvent.submit(screen.getByRole('button', { name: 'Send request' }).closest('form')!);
  expect(screen.getByText('Enter a valid email address for your guardian.')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Send request' })).toBeDisabled();
  fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));
  expect(onClose).toHaveBeenCalledOnce();
});

it('shows a send failure while keeping the form available for retry', async () => {
  mockSend.mockRejectedValueOnce(new Error('rate_limited'));
  render(
    <GuardianDetails
      guardianName="Guardian"
      guardianEmail="guardian@example.com"
      learnerEmail="naledi@example.com"
      onClose={vi.fn()}
      onSent={vi.fn()}
    />,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
  expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong. Try again.');
  fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
  expect(mockSend).toHaveBeenCalledTimes(2);
});
