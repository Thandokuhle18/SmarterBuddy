import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { ResetPassword } from '../../../src/features/auth/ResetPassword';
const mockReset = vi.fn();
const mockUpdate = vi.fn();
vi.mock('../../../src/features/auth/api', () => ({
  requestPasswordReset: (email: string) => mockReset(email),
  updatePassword: (password: string) => mockUpdate(password),
  verifyPasswordRecovery: vi.fn().mockResolvedValue(undefined),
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
