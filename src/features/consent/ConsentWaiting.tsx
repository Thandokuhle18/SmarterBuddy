import { useState } from 'react';
import { Button } from '../../components/Button';
import { GlassCard } from '../../components/layout/GlassCard';
import type { ConsentDecision } from './api';

type WaitingStatus = Extract<ConsentDecision, 'Declined'> | 'Expired' | 'Pending';
type ConsentWaitingProps = {
  status: WaitingStatus;
  guardianEmail: string;
  onResend: () => Promise<void>;
  onDetails: () => void;
  requestSent?: boolean;
};
const copy = {
  Pending: {
    heading: 'Waiting for your guardian',
    body: (email: string) =>
      `We emailed ${maskGuardianEmail(email)}. Your guardian must give consent before you can use Smarter Buddy.`,
  },
  Declined: {
    heading: 'Your guardian declined consent',
    body: () =>
      'You cannot use Smarter Buddy with this account unless your guardian gives consent.',
  },
  Expired: {
    heading: 'The consent link has expired',
    body: () => 'Ask your guardian to use the new link we send.',
  },
} satisfies Record<WaitingStatus, { heading: string; body: (email: string) => string }>;

export function maskGuardianEmail(email: string) {
  const [local = '', domain = ''] = email.split('@');
  return `${local.slice(0, 1)}***@${domain}`;
}

export function ConsentWaiting({
  status,
  guardianEmail,
  onResend,
  onDetails,
  requestSent = false,
}: ConsentWaitingProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  async function resend() {
    setLoading(true);
    setMessage('');
    try {
      await onResend();
      setMessage('Consent email sent.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  }
  return (
    <GlassCard className="consent-waiting">
      <p className="consent-waiting__eyebrow">Guardian consent</p>
      <h1>{copy[status].heading}</h1>
      <p>{copy[status].body(guardianEmail)}</p>
      {requestSent && <p role="status">Consent request sent.</p>}
      {message && <p role="status">{message}</p>}
      {status === 'Pending' && (
        <Button loading={loading} loadingLabel="Sending…" onClick={() => void resend()}>
          Resend email
        </Button>
      )}
      <Button variant={status === 'Pending' ? 'secondary' : 'primary'} onClick={onDetails}>
        {status === 'Pending' ? 'Change guardian details' : 'Send a new request'}
      </Button>
    </GlassCard>
  );
}
