import { useState } from 'react';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { GlassCard } from '../../components/layout/GlassCard';
import { OfflineBanner } from '../../components/OfflineBanner';
import { sendConsentRequest } from './api';
import { useOfflineStatus } from '../../lib/hooks/useOfflineStatus';
import { consentRequestErrorMessage } from './errors';

type GuardianDetailsProps = {
  guardianName: string;
  guardianEmail: string;
  onClose: () => void;
  onSent: () => void;
};

export function GuardianDetails({
  guardianName: initialName,
  guardianEmail: initialEmail,
  onClose,
  onSent,
}: GuardianDetailsProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const offline = useOfflineStatus();
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (offline) return;
    setLoading(true);
    setError('');
    try {
      await sendConsentRequest(name, email);
      onSent();
    } catch (cause) {
      setError(consentRequestErrorMessage(cause));
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="guardian-details-backdrop" role="presentation">
      <GlassCard
        className="guardian-details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="guardian-details-title"
      >
        <h2 id="guardian-details-title">Guardian details</h2>
        <p>We will email this guardian a link to give consent.</p>
        <OfflineBanner forceOffline={offline} />
        <form onSubmit={(event) => void submit(event)}>
          <TextField
            label="Guardian’s full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
          <TextField
            label="Guardian’s email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          {error && <p role="alert">{error}</p>}
          <Button type="submit" disabled={offline} loading={loading} loadingLabel="Sending…">
            Send request
          </Button>
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
        </form>
      </GlassCard>
    </div>
  );
}
