import { supabase } from '../../lib/supabase';

export type SignUpInput = {
  name: string;
  email: string;
  password: string;
  grade: string;
  ageGroup: string;
  guardianName?: string;
  guardianEmail?: string;
};
export async function signUp(input: SignUpInput) {
  const { data, error } = await supabase.functions.invoke('sign-up', { body: input });
  if (error) throw error;
  return data;
}
export async function logIn(email: string, password: string) {
  const { data, error } = await supabase.functions.invoke('log-in', { body: { email, password } });
  if (error) throw error;
  if (data?.session) {
    await supabase.auth.setSession(data.session);
    localStorage.setItem('sb-session-started-at', String(Date.now()));
  }
  return data;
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
