import { beforeEach, describe, expect, it, vi } from 'vitest';
const api = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock('../../src/lib/supabase', () => ({ supabase: { functions: { invoke: api.invoke } } }));
import {
  getConsentRequest,
  recordConsent,
  sendConsentRequest,
} from '../../src/features/consent/api';

beforeEach(() => {
  vi.resetAllMocks();
});

describe('guardian consent API', () => {
  it('loads a valid consent link and records each decision', async () => {
    api.invoke.mockResolvedValueOnce({ data: { displayName: 'Naledi' }, error: null });
    await expect(getConsentRequest('one-time-token')).resolves.toEqual({ displayName: 'Naledi' });
    expect(api.invoke).toHaveBeenCalledWith('get-consent-request', {
      body: { token: 'one-time-token' },
    });
    api.invoke.mockResolvedValueOnce({ data: { recorded: true }, error: null });
    await expect(recordConsent('one-time-token', 'Approved')).resolves.toEqual({ recorded: true });
    expect(api.invoke).toHaveBeenCalledWith('record-consent', {
      body: { token: 'one-time-token', decision: 'Approved' },
    });
    api.invoke.mockResolvedValueOnce({ data: { sent: true }, error: null });
    await expect(sendConsentRequest('Guardian', 'guardian@example.com')).resolves.toEqual({
      sent: true,
    });
  });

  it.each([null, {}, { displayName: 5 }])(
    'rejects malformed consent link response %j',
    async (data) => {
      api.invoke.mockResolvedValue({ data, error: null });
      await expect(getConsentRequest('bad-token')).rejects.toThrow('invalid_consent_link');
    },
  );

  it('shows a server message from a JSON response error', async () => {
    const response = new Response(JSON.stringify({ message: 'This link has expired.' }), {
      status: 400,
    });
    api.invoke.mockResolvedValue({
      data: null,
      error: Object.assign(new Error('function failed'), { context: response }),
    });
    await expect(recordConsent('old-token', 'Declined')).rejects.toThrow('This link has expired.');
  });

  it('preserves function errors when the response has no message or valid JSON', async () => {
    const original = Object.assign(new Error('function failed'), {
      context: new Response('{}', { status: 500 }),
    });
    api.invoke.mockResolvedValue({ data: null, error: original });
    await expect(sendConsentRequest('Guardian', 'guardian@example.com')).rejects.toBe(original);
    const invalidJson = Object.assign(new Error('bad response'), {
      context: new Response('not-json', { status: 500 }),
    });
    api.invoke.mockResolvedValue({ data: null, error: invalidJson });
    await expect(recordConsent('token', 'Approved')).rejects.toBe(invalidJson);
    api.invoke.mockResolvedValue({ data: { ok: true }, error: null });
    await expect(recordConsent('token', 'Declined')).resolves.toEqual({ ok: true });
  });
});
