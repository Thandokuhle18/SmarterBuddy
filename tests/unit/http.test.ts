import { expect, it } from 'vitest';
import { preflight } from '../../supabase/functions/_shared/http';

it('returns a bodyless 204 preflight response and preserves CORS headers', async () => {
  const response = preflight({ 'Access-Control-Allow-Origin': 'http://localhost:5173' });

  expect(response.status).toBe(204);
  expect(response.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:5173');
  expect(await response.text()).toBe('');
});
