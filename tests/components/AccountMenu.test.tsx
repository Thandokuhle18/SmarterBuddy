import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { AccountMenu } from '../../src/components/AccountMenu';
const mockDelete = vi.fn();
const mockSignOut = vi.fn();
const mockUpdateGrade = vi.fn();
vi.mock('../../src/features/auth/api', () => ({
  deleteAccount: () => mockDelete(),
  signOut: () => mockSignOut(),
  updateGrade: (grade: number) => mockUpdateGrade(grade),
}));

it('T-M1-1 shows account details, grade control and links', () => {
  render(
    <MemoryRouter>
      <AccountMenu name="Naledi" email="naledi@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  expect(screen.getByText('Naledi')).toBeVisible();
  expect(screen.getByText('naledi@example.com')).toBeVisible();
  expect(screen.getByRole('button', { name: 'Save grade' })).toBeDisabled();
  expect(screen.getByRole('link', { name: 'Privacy Notice' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Log out' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Delete account' })).toBeVisible();
});
it('T-M1-1 saves a changed grade', async () => {
  mockUpdateGrade.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter>
      <AccountMenu name="N" email="n@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Grade'), { target: { value: '10' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save grade' }));
  await waitFor(() => expect(screen.getByText('Grade updated.')).toBeVisible());
});
it('T-M2-1 confirms deletion and deletes account', async () => {
  mockDelete.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter>
      <AccountMenu name="N" email="n@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  expect(screen.getByRole('dialog', { name: 'Delete your account?' })).toBeVisible();
  expect(
    screen.getByText(
      'Your profile, guardian consent record, quiz results, lesson progress and goals will be deleted immediately and permanently. This cannot be undone.',
    ),
  ).toBeVisible();
  fireEvent.click(screen.getAllByRole('button', { name: 'Delete account' }).at(-1)!);
  await waitFor(() => expect(mockDelete).toHaveBeenCalled());
});
it('keeps the account when deletion is cancelled', () => {
  render(
    <MemoryRouter>
      <AccountMenu name="N" email="n@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  fireEvent.click(screen.getByRole('button', { name: 'Keep account' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

it('shows save and delete errors without losing the menu', async () => {
  mockUpdateGrade.mockRejectedValueOnce(new Error('failed'));
  mockDelete.mockRejectedValueOnce(new Error('failed'));
  render(
    <MemoryRouter>
      <AccountMenu name="N" email="n@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.change(screen.getByLabelText('Grade'), { target: { value: '10' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save grade' }));
  await waitFor(() =>
    expect(screen.getByRole('alert')).toHaveTextContent(
      'We could not save your changes. Check your connection and try again.',
    ),
  );
  fireEvent.click(screen.getByRole('button', { name: 'Delete account' }));
  fireEvent.click(screen.getAllByRole('button', { name: 'Delete account' }).at(-1)!);
  await waitFor(() =>
    expect(screen.getAllByRole('alert').at(-1)).toHaveTextContent(
      'We could not delete your account. Try again.',
    ),
  );
});
it('logs out without a confirmation step', async () => {
  mockSignOut.mockResolvedValueOnce(undefined);
  render(
    <MemoryRouter>
      <AccountMenu name="N" email="n@example.com" grade={9} onClose={() => {}} />
    </MemoryRouter>,
  );
  fireEvent.click(screen.getByRole('button', { name: 'Log out' }));
  await waitFor(() => expect(mockSignOut).toHaveBeenCalled());
});
