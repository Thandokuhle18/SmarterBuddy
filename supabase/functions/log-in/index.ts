import { createClient } from 'npm:@supabase/supabase-js@2';
import { getCorsHeaders } from '../_shared/cors.ts';
import { hashEmail, isLoginLocked } from '../_shared/auth.ts';
import { jsonResponse, preflight } from '../_shared/http.ts';

Deno.serve(async (request) => {
  const cors = getCorsHeaders(request.headers.get('Origin'), Deno.env.get('APP_BASE_URL') ?? '');
  if (!cors) return jsonResponse({ error: 'origin_not_allowed' }, 403, {});
  if (request.method === 'OPTIONS') return preflight(cors);
  if (request.method !== 'POST') return jsonResponse({ error: 'method_not_allowed' }, 405, cors);
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: 'invalid_request' }, 400, cors);
  }
  if (
    typeof body.email !== 'string' ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()) ||
    typeof body.password !== 'string' ||
    body.password.length === 0
  )
    return jsonResponse({ error: 'invalid_request' }, 400, cors);

  const emailHash = await hashEmail(body.email);
  const url = Deno.env.get('SUPABASE_URL')!;
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY')!;
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const admin = createClient(url, serviceKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const auth = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const cutoff = new Date(Date.now() - 15 * 60 * 1000).toISOString();
  const { data: attempts, error: attemptError } = await admin
    .from('login_attempts')
    .select('attempted_at')
    .eq('email_hash', emailHash)
    .gt('attempted_at', cutoff)
    .order('attempted_at', { ascending: true });
  if (attemptError) return jsonResponse({ error: 'login_unavailable' }, 500, cors);
  if (isLoginLocked((attempts ?? []).map((row: { attempted_at: string }) => row.attempted_at)))
    return jsonResponse(
      { error: 'locked', message: 'Too many attempts. Try again in 15 minutes.' },
      429,
      cors,
    );

  const { data, error } = await auth.auth.signInWithPassword({
    email: body.email.trim().toLowerCase(),
    password: body.password,
  });
  if (error?.message.toLowerCase().includes('email not confirmed'))
    return jsonResponse({ verified: false }, 200, cors);
  if (error || !data.session) {
    const { error: insertError } = await admin
      .from('login_attempts')
      .insert({ email_hash: emailHash });
    if (insertError) return jsonResponse({ error: 'login_unavailable' }, 500, cors);
    const { data: recentAttempts, error: recentError } = await admin
      .from('login_attempts')
      .select('attempted_at')
      .eq('email_hash', emailHash)
      .gt('attempted_at', cutoff)
      .order('attempted_at', { ascending: true });
    if (recentError) return jsonResponse({ error: 'login_unavailable' }, 500, cors);
    if (
      isLoginLocked((recentAttempts ?? []).map((row: { attempted_at: string }) => row.attempted_at))
    )
      return jsonResponse(
        { error: 'locked', message: 'Too many attempts. Try again in 15 minutes.' },
        429,
        cors,
      );
    return jsonResponse(
      {
        error: 'invalid_credentials',
        message: 'We could not sign you in. Check your details and try again.',
      },
      401,
      cors,
    );
  }

  const { error: clearError } = await admin
    .from('login_attempts')
    .delete()
    .eq('email_hash', emailHash);
  if (clearError) return jsonResponse({ error: 'login_unavailable' }, 500, cors);
  return jsonResponse({ session: data.session, verified: true }, 200, cors);
});
