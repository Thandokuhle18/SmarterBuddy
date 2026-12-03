export type EmailMessage = { to: string; subject: string; text: string };
export type EmailTransport = { apiKey: string; from: string; fetcher?: typeof fetch };

export function buildGuardianConsentEmail(input: {
  guardianName: string;
  learnerName: string;
  link: string;
}) {
  return {
    subject: 'Your child asked to join Smarter Buddy',
    text: `Hello ${input.guardianName}, ${input.learnerName} wants to use Smarter Buddy, a free learning app for Grades 8–12. We need your permission because they are under 18. Read the Privacy Notice and give or decline consent here: ${input.link}. This link works for 7 days.`,
  };
}

export async function sendEmail(
  message: EmailMessage,
  transport: EmailTransport,
): Promise<boolean> {
  const fetcher = transport.fetcher ?? fetch;
  try {
    const response = await fetcher('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${transport.apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: transport.from,
        to: [message.to],
        subject: message.subject,
        text: message.text,
      }),
    });
    return response.ok;
  } catch {
    return false;
  }
}
