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
  if (!body || typeof body.token !== 'string' || !/^[a-f0-9]{64}$/.test(body.token)) {
    return jsonResponse({ error: 'invalid_consent_link' }, 400, cors);
  }
  const admin = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );
  const { data } = await admin
    .from('consent_requests')
    .select('learner_id,created_at,expires_at,used_at')
    .eq('token_hash', await sha256(body.token))
    .is('used_at', null)
    .gt('expires_at', new Date().toISOString())
    .maybeSingle();
  if (!data) return jsonResponse({ error: 'consent_expired_or_used' }, 404, cors);
  const { data: newer } = await admin
    .from('consent_requests')
    .select('id')
    .eq('learner_id', data.learner_id)
    .gt('created_at', data.created_at)
    .limit(1);
  if (newer?.length) return jsonResponse({ error: 'consent_expired_or_used' }, 404, cors);
  const { data: learner } = await admin
    .from('learners')
    .select('display_name')
    .eq('id', data.learner_id)
    .maybeSingle();
  if (!learner) return jsonResponse({ error: 'consent_expired_or_used' }, 404, cors);
  return jsonResponse({ displayName: learner.display_name }, 200, cors);
});
