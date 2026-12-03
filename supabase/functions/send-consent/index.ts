import { createClient } from 'npm:@supabase/supabase-js@2';
import { createConsentRequest } from '../_shared/consent.ts';
import { getCorsHeaders } from '../_shared/cors.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

Deno.serve(async (request) => {
  const appBaseUrl = Deno.env.get('APP_BASE_URL') ?? '';
  const cors = getCorsHeaders(request.headers.get('Origin'), appBaseUrl);
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  const authorization = request.headers.get('Authorization') ?? '';
  const token = authorization.replace(/^Bearer\s+/i, '');
  const url = Deno.env.get('SUPABASE_URL')!;
  const anon = createClient(url, Deno.env.get('SUPABASE_ANON_KEY')!);
  const { data: authData, error: authError } = await anon.auth.getUser(token);
  if (authError || !authData.user) return jsonResponse({ error: 'unauthorized' }, 401, cors);
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.guardianName !== 'string' ||
    body.guardianName.trim().length < 1 ||
    body.guardianName.trim().length > 40 ||
    typeof body.guardianEmail !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.guardianEmail)
  ) {
    return jsonResponse(
      { error: 'invalid_guardian_details', message: 'Enter valid guardian details.' },
      400,
      cors,
    );
  }
  const admin = createClient(url, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);
  const { data: learner } = await admin
    .from('learners')
    .select('display_name,consent_status')
    .eq('id', authData.user.id)
    .maybeSingle();
  if (!learner || learner.consent_status === 'Approved' || learner.consent_status === 'Not needed')
    return jsonResponse({ error: 'consent_not_required' }, 403, cors);
  const result = await createConsentRequest({
    admin,
    learnerId: authData.user.id,
    learnerName: learner.display_name,
    guardianName: body.guardianName,
    guardianEmail: body.guardianEmail,
    appBaseUrl,
    resendApiKey: Deno.env.get('RESEND_API_KEY') ?? '',
    emailFrom: Deno.env.get('EMAIL_FROM') ?? '',
  });
  if (!result.ok) {
    const limited = result.reason.includes('rate_limit');
    const message = result.reason.includes('rate_limit_guardian')
      ? 'This guardian email has received too many requests today. Try again tomorrow.'
      : limited
        ? 'You can send 3 consent emails per day. Try again tomorrow.'
        : 'Something went wrong. Try again.';
    return jsonResponse({ error: result.reason, message }, limited ? 429 : 500, cors);
  }
  return jsonResponse({ sent: result.sent }, 200, cors);
});
