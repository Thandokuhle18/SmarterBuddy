import { expect, it, vi } from 'vitest';
import { buildGuardianConsentEmail, sendEmail } from '../../supabase/functions/_shared/email';

it('builds the PRD guardian consent subject and body with the supplied link', () => {
  expect(
    buildGuardianConsentEmail({
      guardianName: 'Lerato',
      learnerName: 'Naledi',
      link: 'https://app.example/consent/token',
    }),
  ).toEqual({
    subject: 'Your child asked to join Smarter Buddy',
    text: 'Hello Lerato, Naledi wants to use Smarter Buddy, a free learning app for Grades 8–12. We need your permission because they are under 18. Read the Privacy Notice and give or decline consent here: https://app.example/consent/token. This link works for 7 days.',
  });
});
it('sends through injected transport and reports a rejected Resend response', async () => {
  const fetcher = vi
    .fn()
    .mockResolvedValueOnce(new Response('', { status: 200 }))
    .mockResolvedValueOnce(new Response('', { status: 403 }));
  await expect(
    sendEmail(
      { to: 'owner@example.com', subject: 'Subject', text: 'Body' },
      { apiKey: 'test-key', from: 'onboarding@resend.dev', fetcher },
    ),
  ).resolves.toBe(true);
  await expect(
    sendEmail(
      { to: 'owner@example.com', subject: 'Subject', text: 'Body' },
      { apiKey: 'test-key', from: 'onboarding@resend.dev', fetcher },
    ),
  ).resolves.toBe(false);
  expect(fetcher).toHaveBeenCalledTimes(2);
});

it('reports a network failure as an unsent message', async () => {
  const fetcher = vi.fn().mockRejectedValue(new Error('network unavailable'));
  await expect(
    sendEmail(
      { to: 'owner@example.com', subject: 'Subject', text: 'Body' },
      { apiKey: 'test-key', from: 'onboarding@resend.dev', fetcher },
    ),
  ).resolves.toBe(false);
});
