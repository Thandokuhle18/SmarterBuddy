import { beforeEach, describe, expect, it, vi } from 'vitest';
const mocks = vi.hoisted(() => ({
  invoke: vi.fn(),
  setSession: vi.fn(),
  resetPasswordForEmail: vi.fn(),
  resend: vi.fn(),
  updateUser: vi.fn(),
  verifyOtp: vi.fn(),
  signOut: vi.fn(),
  getUser: vi.fn(),
  from: vi.fn(),
  update: vi.fn(),
  eq: vi.fn(),
}));
vi.mock('../../src/lib/supabase', () => ({
  supabase: {
    functions: { invoke: mocks.invoke },
    auth: {
      setSession: mocks.setSession,
      resetPasswordForEmail: mocks.resetPasswordForEmail,
      resend: mocks.resend,
      updateUser: mocks.updateUser,
      verifyOtp: mocks.verifyOtp,
      signOut: mocks.signOut,
      getUser: mocks.getUser,
    },
    from: mocks.from,
  },
}));
import {
  deleteAccount,
  logIn,
  requestPasswordReset,
  resendVerification,
  signOut,
  signUp,
  updateGrade,
  updatePassword,
  verifyPasswordRecovery,
} from '../../src/features/auth/api';

describe('auth API wrappers', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    mocks.invoke.mockResolvedValue({ data: {}, error: null });
    mocks.setSession.mockResolvedValue({ error: null });
    mocks.resetPasswordForEmail.mockResolvedValue({ error: null });
    mocks.resend.mockResolvedValue({ error: null });
    mocks.updateUser.mockResolvedValue({ error: null });
    mocks.verifyOtp.mockResolvedValue({ error: null });
    mocks.signOut.mockResolvedValue({ error: null });
    mocks.getUser.mockResolvedValue({ data: { user: { id: 'learner-id' } } });
    mocks.eq.mockResolvedValue({ error: null });
    mocks.update.mockReturnValue({ eq: mocks.eq });
    mocks.from.mockReturnValue({ update: mocks.update });
  });
  it('invokes sign-up and login, storing the session start time', async () => {
    await signUp({
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: '9',
      ageGroup: '18 or older',
      privacyAccepted: true,
    });
    expect(mocks.invoke).toHaveBeenCalledWith('sign-up', expect.anything());
    mocks.invoke.mockResolvedValueOnce({
      data: { session: { access_token: 'token' } },
      error: null,
    });
    await logIn('n@example.com', 'password1');
    expect(mocks.setSession).toHaveBeenCalled();
    expect(localStorage.getItem('sb-session-started-at')).not.toBeNull();
  });
  it('throws invoke errors', async () => {
    mocks.invoke.mockResolvedValueOnce({ data: null, error: new Error('invoke') });
    await expect(
      signUp({
        name: 'N',
        email: 'n@example.com',
        password: 'password1',
        grade: '9',
        ageGroup: '18 or older',
        privacyAccepted: true,
      }),
    ).rejects.toThrow('invoke');
  });
  it('supports password reset, update and recovery verification', async () => {
    await requestPasswordReset('n@example.com');
    await updatePassword('password2');
    await verifyPasswordRecovery('hash');
    expect(mocks.resetPasswordForEmail).toHaveBeenCalled();
    expect(mocks.updateUser).toHaveBeenCalledWith({ password: 'password2' });
    expect(mocks.verifyOtp).toHaveBeenCalledWith({ token_hash: 'hash', type: 'recovery' });
  });
  it('signs out and deletes the account using the caller session', async () => {
    await signOut();
    await deleteAccount();
    expect(mocks.invoke).toHaveBeenCalledWith('delete-account', { body: {} });
  });
  it('updates only the current learner grade', async () => {
    await updateGrade(10);
    expect(mocks.from).toHaveBeenCalledWith('learners');
    expect(mocks.eq).toHaveBeenCalledWith('id', 'learner-id');
  });
});
it('maps function response errors to their server message and keeps login without a session', async () => {
  const response = new Response(
    JSON.stringify({ message: 'This email already has an account. Log in instead?' }),
    { status: 409 },
  );
  mocks.invoke.mockResolvedValueOnce({
    data: null,
    error: Object.assign(new Error('function failed'), { context: response }),
  });
  await expect(
    signUp({
      name: 'N',
      email: 'n@example.com',
      password: 'password1',
      grade: '9',
      ageGroup: '18 or older',
      privacyAccepted: true,
    }),
  ).rejects.toThrow('This email already has an account. Log in instead?');
  mocks.invoke.mockResolvedValueOnce({ data: { verified: false }, error: null });
  await logIn('n@example.com', 'password1');
  expect(mocks.setSession).not.toHaveBeenCalled();
});
it('resends verification and surfaces errors from auth operations', async () => {
  await resendVerification('n@example.com');
  mocks.resetPasswordForEmail.mockResolvedValueOnce({ error: new Error('reset') });
  await expect(requestPasswordReset('n@example.com')).rejects.toThrow('reset');
  mocks.updateUser.mockResolvedValueOnce({ error: new Error('update') });
  await expect(updatePassword('password2')).rejects.toThrow('update');
  mocks.verifyOtp.mockResolvedValueOnce({ error: new Error('expired') });
  await expect(verifyPasswordRecovery('bad')).rejects.toThrow('expired');
  mocks.signOut.mockResolvedValueOnce({ error: new Error('logout') });
  await expect(signOut()).rejects.toThrow('logout');
});
it('handles function deletion and grade update errors', async () => {
  mocks.invoke.mockResolvedValueOnce({ data: null, error: new Error('delete') });
  await expect(deleteAccount()).rejects.toThrow('delete');
  mocks.eq.mockResolvedValueOnce({ error: new Error('grade') });
  await expect(updateGrade(11)).rejects.toThrow('grade');
});
