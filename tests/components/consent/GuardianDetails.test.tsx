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
