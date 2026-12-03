import { expect, it } from 'vitest';
import { jsonResponse, preflight } from '../../supabase/functions/_shared/http';

it('returns a bodyless 204 preflight response and preserves CORS headers', async () => {
  const response = preflight({ 'Access-Control-Allow-Origin': 'http://localhost:5173' });

  expect(response.status).toBe(204);
  expect(response.headers.get('Access-Control-Allow-Origin')).toBe('http://localhost:5173');
  expect(await response.text()).toBe('');
});

it('returns JSON responses with no-store and caller headers', async () => {
  const response = jsonResponse({ ok: true }, 201, { 'X-Request-Id': 'test-id' });
  expect(response.status).toBe(201);
  expect(response.headers.get('X-Request-Id')).toBe('test-id');
  expect(response.headers.get('Cache-Control')).toBe('no-store');
  expect(response.headers.get('Content-Type')).toBe('application/json; charset=utf-8');
  await expect(response.json()).resolves.toEqual({ ok: true });
});
