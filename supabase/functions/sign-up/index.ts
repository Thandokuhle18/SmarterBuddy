import { createClient } from 'npm:@supabase/supabase-js@2';
import { getCorsHeaders } from '../_shared/cors.ts';
import { sha256, validateSignUp } from '../_shared/auth.ts';
import { buildGuardianConsentEmail, sendEmail } from '../_shared/email.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

Deno.serve(async (request) => {
  const appBaseUrl = Deno.env.get('APP_BASE_URL') ?? '';
  const cors = getCorsHeaders(request.headers.get('Origin'), appBaseUrl);
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_request' }, 400, cors);
  }
  const validation = validateSignUp({
    name: body.name,
    email: body.email,
    password: body.password,
    grade: typeof body.grade === 'string' ? Number(body.grade) : body.grade,
    ageGroup: body.ageGroup,
    guardianName: body.guardianName,
    guardianEmail: body.guardianEmail,
    privacyAccepted: body.privacyAccepted,
  });
  if (!validation.ok) {
    const messages: Record<string, string> = {
      name: 'Enter a name of 1 to 40 characters.',
      email: 'Enter a valid email address.',
      password: 'At least 8 characters, including a number.',
      grade: 'Choose your grade.',
      age: 'You must be 13 or older to use Smarter Buddy.',
      guardian: 'Enter a valid email address for your guardian.',
      privacy: 'Tick the box to continue.',
    };
    return jsonResponse(
      { error: validation.reason, message: messages[validation.reason] },
      400,
      cors,
    );
  }

  const email = String(body.email).trim().toLowerCase();
  const learnerName = String(body.name).trim();
  const ageGroup = String(body.ageGroup);
  const grade = Number(body.grade);
  const url = Deno.env.get('SUPABASE_URL')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await auth.auth.signUp({
    email,
    password: String(body.password),
    options: { data: { display_name: learnerName }, emailRedirectTo: `${appBaseUrl}/log-in` },
  });
  if (error || !data.user) {
    if (
      error?.message.toLowerCase().includes('already registered') ||
      (data.user && data.user.identities?.length === 0)
    )
      return jsonResponse(
        { error: 'duplicate_email', message: 'This email already has an account. Log in instead?' },
        409,
        cors,
      );
    return jsonResponse(
      { error: 'signup_failed', message: 'Something went wrong. Try again.' },
      500,
      cors,
    );
  }

  const consentStatus = ageGroup === '13 to 17' ? 'Pending' : 'Not needed';
  const { error: profileError } = await admin
    .from('learners')
    .insert({
      id: data.user.id,
      display_name: learnerName,
      grade,
      age_group: ageGroup,
      consent_status: consentStatus,
    });
  if (profileError) {
    await admin.auth.admin.deleteUser(data.user.id).catch(() => {
      console.error('signup_auth_rollback_failed');
    });
    return jsonResponse(
      { error: 'signup_failed', message: 'Something went wrong. Try again.' },
      500,
      cors,
    );
  }

  let guardianEmailSent = true;
  if (ageGroup === '13 to 17') {
    const tokenBytes = crypto.getRandomValues(new Uint8Array(32));
    const rawToken = Array.from(tokenBytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
    const tokenHash = await sha256(rawToken);
    const guardianName = String(body.guardianName).trim();
    const guardianEmail = String(body.guardianEmail).trim().toLowerCase();
    const { error: consentError } = await admin
      .from('consent_requests')
      .insert({
        learner_id: data.user.id,
        guardian_name: guardianName,
        guardian_email: guardianEmail,
        token_hash: tokenHash,
      });
    if (consentError) {
      await admin.auth.admin.deleteUser(data.user.id).catch(() => {
        console.error('signup_consent_rollback_failed');
      });
      return jsonResponse(
        { error: 'signup_failed', message: 'Something went wrong. Try again.' },
        500,
        cors,
      );
    }
    const mail = buildGuardianConsentEmail({
      guardianName,
      learnerName,
      link: `${appBaseUrl}/consent?token=${rawToken}`,
    });
    guardianEmailSent = await sendEmail(
      { to: guardianEmail, ...mail },
      { apiKey: Deno.env.get('RESEND_API_KEY') ?? '', from: Deno.env.get('EMAIL_FROM') ?? '' },
    );
  }

  return jsonResponse({ created: true, consentStatus, guardianEmailSent }, 200, cors);
});
