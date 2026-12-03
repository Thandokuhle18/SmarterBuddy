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
  learnerEmail: string;
  onClose: () => void;
  onSent: () => void;
};

export function GuardianDetails({
  guardianName: initialName,
  guardianEmail: initialEmail,
  learnerEmail,
  onClose,
  onSent,
}: GuardianDetailsProps) {
  const [name, setName] = useState(initialName);
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [touched, setTouched] = useState({ name: false, email: false });
  const offline = useOfflineStatus();
  const nameError =
    name.trim().length < 1 || name.trim().length > 40 ? 'Enter a name of 1 to 40 characters.' : '';
  const emailError = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ? 'Enter a valid email address for your guardian.'
    : email.toLowerCase() === learnerEmail.toLowerCase()
      ? 'Use your guardian’s email, not your own.'
      : '';
  const valid = !nameError && !emailError;
  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setTouched({ name: true, email: true });
    if (!valid) return;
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
        <form onSubmit={(event) => void submit(event)} noValidate>
          <TextField
            label="Guardian’s full name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            onBlur={() => setTouched((current) => ({ ...current, name: true }))}
            error={touched.name ? nameError : ''}
          />
          <TextField
            label="Guardian’s email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            onBlur={() => setTouched((current) => ({ ...current, email: true }))}
            error={touched.email ? emailError : ''}
          />
          {error && <p role="alert">{error}</p>}
          <Button
            type="submit"
            disabled={offline || !valid}
            loading={loading}
            loadingLabel="Sending…"
          >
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
