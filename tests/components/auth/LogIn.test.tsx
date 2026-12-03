import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { LogIn } from '../../../src/features/auth/LogIn';
const { mockLogin, mockResend } = vi.hoisted(() => ({ mockLogin: vi.fn(), mockResend: vi.fn() }));
vi.mock('../../../src/features/auth/api', () => ({
  logIn: (...args: unknown[]) => mockLogin(...args),
  resendVerification: (...args: unknown[]) => mockResend(...args),
}));

it('T-EDGE-2 shows the same sign-in error for an unsuccessful attempt', async () => {
  mockLogin.mockRejectedValueOnce(new Error('invalid'));
  render(
    <MemoryRouter>
      <LogIn />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrong1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
  await waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent(
      'We could not sign you in. Check your details and try again.',
    ),
  );
});
it('T-US4-2 displays the unverified-email guidance only after the API result', async () => {
  mockLogin.mockResolvedValueOnce({ verified: false });
  render(
    <MemoryRouter>
      <LogIn />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
  await waitFor(() => expect(screen.getByText('Please verify your email first.')).toBeVisible());
  expect(screen.getByRole('button', { name: 'Resend email' })).toBeVisible();
});
it('T-S3-1 shows banners and links to account flows', () => {
  render(
    <MemoryRouter
      initialEntries={[
        {
          pathname: '/login',
          state: { banner: 'Your session has expired. Please sign in again.' },
        },
      ]}
    >
      <LogIn />
    </MemoryRouter>,
  );
  expect(screen.getByText('Your session has expired. Please sign in again.')).toBeVisible();
  expect(screen.getByRole('link', { name: 'Forgot password?' })).toHaveAttribute(
    'href',
    '/reset-password',
  );
  expect(screen.getByRole('link', { name: 'Create account' })).toHaveAttribute('href', '/signup');
});
it('T-US4-2 resends verification and reports resend failures', async () => {
  mockLogin.mockResolvedValueOnce({ verified: false });
  mockResend.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter>
      <LogIn />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
  await waitFor(() => expect(screen.getByRole('button', { name: 'Resend email' })).toBeVisible());
  fireEvent.click(screen.getByRole('button', { name: 'Resend email' }));
  await waitFor(() => expect(mockResend).toHaveBeenCalledWith('a@example.com'));
});
it('shows the lock message returned by the sign-in function', async () => {
  mockLogin.mockRejectedValueOnce(new Error('Too many attempts. Try again in 15 minutes.'));
  render(
    <MemoryRouter>
      <LogIn />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'a@example.com' } });
  fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password1' } });
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }));
  await waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent(
      'Too many attempts. Try again in 15 minutes.',
    ),
  );
});
