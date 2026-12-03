import { createClient } from 'npm:@supabase/supabase-js@2';
import { getCorsHeaders } from '../_shared/cors.ts';
import { sha256 } from '../_shared/auth.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

Deno.serve(async (request) => {
  const appBaseUrl = Deno.env.get('APP_BASE_URL') ?? '';
  const cors = getCorsHeaders(request.headers.get('Origin'), appBaseUrl);
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.token !== 'string' ||
    !/^[a-f0-9]{64}$/.test(body.token) ||
    !['Approved', 'Declined'].includes(body.decision)
  ) {
    return jsonResponse({ error: 'invalid_request' }, 400, cors);
  }
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );
  const { error } = await admin.rpc('record_guardian_consent', {
    p_token_hash: await sha256(body.token),
    p_decision: body.decision,
  });
  if (error) return jsonResponse({ error: 'consent_expired_or_used' }, 409, cors);
  return jsonResponse({ recorded: true }, 200, cors);
});
