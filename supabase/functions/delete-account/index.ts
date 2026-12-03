import { createClient } from 'npm:@supabase/supabase-js@2';
import { getCorsHeaders } from '../_shared/cors.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

Deno.serve(async (request) => {
  const cors = getCorsHeaders(request.headers.get('Origin'), Deno.env.get('APP_BASE_URL') ?? '');
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  const authorization = request.headers.get('Authorization');
  const token = authorization?.match(/^Bearer\s+(.+)$/i)?.[1];
  if (!token) return jsonResponse({ error: 'unauthorized' }, 401, cors);
  const url = Deno.env.get('SUPABASE_URL')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: userData, error: userError } = await auth.auth.getUser(token);
  if (userError || !userData.user) return jsonResponse({ error: 'unauthorized' }, 401, cors);
  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { error } = await admin.auth.admin.deleteUser(userData.user.id);
  if (error)
    return jsonResponse(
      { error: 'delete_failed', message: 'We could not delete your account. Try again.' },
      500,
      cors,
    );
  return jsonResponse({ deleted: true }, 200, cors);
});
