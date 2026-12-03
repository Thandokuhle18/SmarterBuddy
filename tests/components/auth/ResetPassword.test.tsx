import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { ResetPassword } from '../../../src/features/auth/ResetPassword';
const { mockReset, mockUpdate, mockVerify } = vi.hoisted(() => ({
  mockReset: vi.fn(),
  mockUpdate: vi.fn(),
  mockVerify: vi.fn().mockResolvedValue(undefined),
}));
vi.mock('../../../src/features/auth/api', () => ({
  requestPasswordReset: (email: string) => mockReset(email),
  updatePassword: (password: string) => mockUpdate(password),
  verifyPasswordRecovery: (...args: unknown[]) => mockVerify(...args),
}));

it('T-US4-3 returns the same reset response for any email', async () => {
  mockReset.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter>
      <ResetPassword />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'unknown@example.com' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send link' }));
  await waitFor(() =>
    expect(
      screen.getByText('If an account exists for this email, we have sent a reset link.'),
    ).toBeVisible(),
  );
});
it('shows the new password form when opened with a reset token hash', () => {
  window.history.replaceState({}, '', '/reset-password?token_hash=abc');
  render(
    <MemoryRouter initialEntries={['/reset-password?token_hash=abc']}>
      <ResetPassword />
    </MemoryRouter>,
  );
  expect(screen.getByRole('heading', { name: 'Choose a new password' })).toBeVisible();
  window.history.replaceState({}, '', '/');
});
it('T-US4-4 shows expired reset links and offers a new request', async () => {
  mockVerify.mockRejectedValueOnce(new Error('expired'));
  render(
    <MemoryRouter initialEntries={['/reset-password?token_hash=expired']}>
      <ResetPassword />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByText('This link has expired. Request a new one.')).toBeVisible(),
  );
  expect(screen.getByRole('button', { name: 'Request new link' })).toBeVisible();
});
it('T-US4-4 saves a valid new password', async () => {
  mockVerify.mockResolvedValueOnce(undefined);
  mockUpdate.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter initialEntries={['/reset-password?token_hash=valid']}>
      <ResetPassword />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'newpass1' } });
  fireEvent.change(screen.getByLabelText('Confirm new password'), {
    target: { value: 'newpass1' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Save password' }));
  await waitFor(() => expect(mockUpdate).toHaveBeenCalledWith('newpass1'));
});
it('shows password rules and mismatch errors in reset mode', () => {
  render(
    <MemoryRouter initialEntries={['/reset-password?token_hash=valid']}>
      <ResetPassword />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('New password'), { target: { value: 'short' } });
  fireEvent.blur(screen.getByLabelText('New password'));
  expect(screen.getByText('At least 8 characters, including a number.')).toBeVisible();
  fireEvent.change(screen.getByLabelText('Confirm new password'), {
    target: { value: 'different1' },
  });
  fireEvent.blur(screen.getByLabelText('Confirm new password'));
  expect(screen.getByText('Passwords do not match.')).toBeVisible();
});
