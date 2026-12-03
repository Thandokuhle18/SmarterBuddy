import { expect, it } from 'vitest';
import { getCorsHeaders } from '../../supabase/functions/_shared/cors';

it('allows only the configured app origin for cross-origin requests', () => {
  expect(
    getCorsHeaders('http://localhost:5173', 'http://localhost:5173')?.[
      'Access-Control-Allow-Origin'
    ],
  ).toBe('http://localhost:5173');
  expect(getCorsHeaders('https://bad.example', 'http://localhost:5173')).toBeNull();
  expect(getCorsHeaders(null, 'http://localhost:5173')).toBeNull();
  expect(getCorsHeaders('not a URL', 'http://localhost:5173')).toBeNull();
  expect(getCorsHeaders('http://localhost:5173', 'not a URL')).toBeNull();
  expect(getCorsHeaders('http://localhost:5173', '')).toBeNull();
});
