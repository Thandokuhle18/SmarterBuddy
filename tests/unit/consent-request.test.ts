import { beforeEach, describe, expect, it, vi } from 'vitest';
import { createConsentRequest } from '../../supabase/functions/_shared/consent';

function makeAdmin(insertError: { message: string } | null = null) {
  const insert = vi.fn().mockResolvedValue({ error: insertError });
  const update = vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) });
  const from = vi.fn((table: string) => (table === 'consent_requests' ? { insert } : { update }));
  return { admin: { from } as never, from, insert, update };
}

beforeEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('createConsentRequest', () => {
  it('stores only a token hash, marks consent pending and emails the normalized address', async () => {
    const db = makeAdmin();
    const fetcher = vi.fn().mockResolvedValue(new Response('', { status: 202 }));
    vi.stubGlobal('fetch', fetcher);
    const result = await createConsentRequest({
      admin: db.admin,
      learnerId: 'learner-1',
      learnerName: 'Naledi',
      guardianName: '  Lerato Khumalo  ',
      guardianEmail: '  LERATO@example.com ',
      appBaseUrl: 'https://app.example',
      resendApiKey: 'test-key',
      emailFrom: 'test@example.com',
    });
    expect(result).toEqual({ ok: true, sent: true });
    const stored = db.insert.mock.calls[0]?.[0] as Record<string, unknown>;
    expect(stored).toMatchObject({
      learner_id: 'learner-1',
      guardian_name: 'Lerato Khumalo',
      guardian_email: 'lerato@example.com',
    });
    expect(stored.token_hash).toMatch(/^[a-f0-9]{64}$/);
    expect(db.update).toHaveBeenCalledWith({ consent_status: 'Pending' });
    const [, request] = fetcher.mock.calls[0] as [string, RequestInit];
    const email = JSON.parse(String(request.body)) as { to: string[]; text: string };
    expect(email.to).toEqual(['lerato@example.com']);
    const link = email.text.match(/https:\/\/app\.example\/consent#[a-f0-9]{64}/)?.[0];
    expect(link).toBeTruthy();
    expect(stored.token_hash).not.toBe(link?.split('#')[1]);
  });

  it('returns the database insert error without changing the learner or sending email', async () => {
    const db = makeAdmin({ message: 'request limit' });
    const fetcher = vi.fn();
    vi.stubGlobal('fetch', fetcher);
    await expect(
      createConsentRequest({
        admin: db.admin,
        learnerId: 'l',
        learnerName: 'N',
        guardianName: 'G',
        guardianEmail: 'g@example.com',
        appBaseUrl: 'https://app.example',
        resendApiKey: 'test-key',
        emailFrom: 'test@example.com',
      }),
    ).resolves.toEqual({ ok: false, reason: 'request limit' });
    expect(db.update).not.toHaveBeenCalled();
    expect(fetcher).not.toHaveBeenCalled();
  });

  it('returns false when Resend rejects delivery', async () => {
    const db = makeAdmin();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('', { status: 403 })));
    await expect(
      createConsentRequest({
        admin: db.admin,
        learnerId: 'l',
        learnerName: 'N',
        guardianName: 'G',
        guardianEmail: 'g@example.com',
        appBaseUrl: 'https://app.example',
        resendApiKey: 'test-key',
        emailFrom: 'test@example.com',
      }),
    ).resolves.toEqual({ ok: true, sent: false });
  });
});
