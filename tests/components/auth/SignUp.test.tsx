import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { SignUp } from '../../../src/features/auth/SignUp';
import { signUp } from '../../../src/features/auth/api';
vi.mock('../../../src/features/auth/api', () => ({ signUp: vi.fn().mockResolvedValue({}) }));
const pick = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } });

it('T-US1-3 rejects under-thirteen age group and keeps account creation disabled', () => {
  render(
    <MemoryRouter>
      <SignUp />
    </MemoryRouter>,
  );
  pick('Age group', 'Under 13');
  expect(screen.getByText('You must be 13 or older to use Smarter Buddy.')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Create account' })).toBeDisabled();
});
it('T-S2-1 validates the form and only shows guardian fields for ages 13 to 17', async () => {
  render(
    <MemoryRouter>
      <SignUp />
    </MemoryRouter>,
  );
  expect(screen.queryByLabelText('Guardian’s full name')).not.toBeInTheDocument();
  pick('Name', 'Naledi');
  pick('Email', 'learner@example.com');
  pick('Password', 'password1');
  pick('Confirm password', 'password1');
  pick('Grade', '10');
  pick('Age group', '13 to 17');
  expect(screen.getByLabelText('Guardian’s full name')).toBeInTheDocument();
  pick('Guardian’s full name', 'Guardian Example');
  pick('Guardian’s email', 'learner@example.com');
  fireEvent.click(screen.getByRole('checkbox'));
  fireEvent.blur(screen.getByLabelText('Guardian’s email'));
  expect(screen.getByText('Use your guardian’s email, not your own.')).toBeInTheDocument();
  pick('Guardian’s email', 'guardian@example.com');
  expect(screen.getByRole('button', { name: 'Create account' })).toBeEnabled();
  fireEvent.click(screen.getByRole('button', { name: 'Create account' }));
  await waitFor(() =>
    expect(signUp).toHaveBeenCalledWith(
      expect.objectContaining({
        email: 'learner@example.com',
        guardianEmail: 'guardian@example.com',
      }),
    ),
  );
});
it('shows password validation after leaving the field', () => {
  render(
    <MemoryRouter>
      <SignUp />
    </MemoryRouter>,
  );
  pick('Password', 'short');
  fireEvent.blur(screen.getByLabelText('Password'));
  expect(screen.getByText('At least 8 characters, including a number.')).toBeInTheDocument();
});
