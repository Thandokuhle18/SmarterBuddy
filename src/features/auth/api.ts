import { supabase } from '../../lib/supabase';

export type SignUpInput = {
  name: string;
  email: string;
  password: string;
  grade: string;
  ageGroup: string;
  privacyAccepted: boolean;
  guardianName?: string;
  guardianEmail?: string;
};
async function throwFunctionError(error: unknown): Promise<never> {
  const response =
    error instanceof Error ? (error as Error & { context?: unknown }).context : undefined;
  if (response instanceof Response) {
    const payload = await response
      .clone()
      .json()
      .catch(() => null);
    if (typeof payload?.message === 'string') throw new Error(payload.message);
  }
  throw new Error(error instanceof Error ? error.message : 'Something went wrong. Try again.');
}

export async function signUp(input: SignUpInput) {
  const { data, error } = await supabase.functions.invoke('sign-up', { body: input });
  if (error) await throwFunctionError(error);
  return data;
}
export async function logIn(email: string, password: string) {
  const { data, error } = await supabase.functions.invoke('log-in', { body: { email, password } });
  if (error) await throwFunctionError(error);
  if (data?.session) {
    await supabase.auth.setSession(data.session);
    localStorage.setItem('sb-session-started-at', String(Date.now()));
  }
  return data;
}
export async function resendVerification(email: string) {
  const { error } = await supabase.auth.resend({ type: 'signup', email });
  if (error) throw error;
}
export async function requestPasswordReset(email: string) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });
  if (error) throw error;
}
export async function verifyPasswordRecovery(tokenHash: string) {
  const { error } = await supabase.auth.verifyOtp({ token_hash: tokenHash, type: 'recovery' });
  if (error) throw error;
}
export async function updatePassword(password: string) {
  const { error } = await supabase.auth.updateUser({ password });
  if (error) throw error;
}
export async function signOut() {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
export async function deleteAccount() {
  const { error } = await supabase.functions.invoke('delete-account', { body: {} });
  if (error) throw error;
  await supabase.auth.signOut();
}

export async function updateGrade(grade: number) {
  const { error } = await supabase
    .from('learners')
    .update({ grade })
    .eq('id', (await supabase.auth.getUser()).data.user?.id);
  if (error) throw error;
}
