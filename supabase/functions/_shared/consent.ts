import { createClient } from 'npm:@supabase/supabase-js@2';
import { sha256 } from './auth.ts';
import { buildGuardianConsentEmail, sendEmail } from './email.ts';

type ConsentAdmin = ReturnType<typeof createClient>;

export async function createConsentRequest(input: {
  admin: ConsentAdmin;
  learnerId: string;
  learnerName: string;
  guardianName: string;
  guardianEmail: string;
  appBaseUrl: string;
  resendApiKey: string;
  emailFrom: string;
}) {
  const tokenBytes = crypto.getRandomValues(new Uint8Array(32));
  const token = Array.from(tokenBytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  const tokenHash = await sha256(token);
  const guardianName = input.guardianName.trim();
  const guardianEmail = input.guardianEmail.trim().toLowerCase();
  const { error } = await input.admin.from('consent_requests').insert({
    learner_id: input.learnerId,
    guardian_name: guardianName,
    guardian_email: guardianEmail,
    token_hash: tokenHash,
  });
  if (error) return { ok: false as const, reason: error.message };
  await input.admin
    .from('learners')
    .update({ consent_status: 'Pending' })
    .eq('id', input.learnerId);
  const mail = buildGuardianConsentEmail({
    guardianName,
    learnerName: input.learnerName,
    link: `${input.appBaseUrl}/consent#${token}`,
  });
  const sent = await sendEmail(
    { to: guardianEmail, ...mail },
    { apiKey: input.resendApiKey, from: input.emailFrom },
  );
  return { ok: true as const, sent };
}
