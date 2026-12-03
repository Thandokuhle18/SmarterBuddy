import { afterEach, expect, it, vi } from 'vitest';

const { createClient } = vi.hoisted(() => ({ createClient: vi.fn() }));
vi.mock('@supabase/supabase-js', () => ({ createClient }));

afterEach(() => {
  vi.unstubAllEnvs();
});

it('T-SETUP-3 configures the public client for the approved project', async () => {
  vi.stubEnv('VITE_SUPABASE_URL', 'https://uhbavkztyvtqfngsgmji.supabase.co');
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
  vi.resetModules();

  await import('../../src/lib/supabase');

  expect(createClient).toHaveBeenCalledWith(
    'https://uhbavkztyvtqfngsgmji.supabase.co',
    'test-anon-key',
    { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } },
  );
});

it('rejects missing public configuration and a different project host', async () => {
  vi.stubEnv('VITE_SUPABASE_URL', '');
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', '');
  vi.resetModules();
  await expect(import('../../src/lib/supabase')).rejects.toThrow(
    'Supabase public configuration is missing.',
  );

  vi.stubEnv('VITE_SUPABASE_URL', 'https://other-project.supabase.co');
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'test-anon-key');
  vi.resetModules();
  await expect(import('../../src/lib/supabase')).rejects.toThrow(
    'This build is configured for the wrong Supabase project.',
  );
});
