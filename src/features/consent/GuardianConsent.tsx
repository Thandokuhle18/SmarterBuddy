import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button } from '../../components/Button';
import { LoadingPlaceholder } from '../../components/LoadingPlaceholder';
import { OfflineBanner } from '../../components/OfflineBanner';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { GlassCard } from '../../components/layout/GlassCard';
import { PrivacyNotice } from '../../components/modals/PrivacyNotice';
import { useOfflineStatus } from '../../lib/hooks/useOfflineStatus';
import { getConsentRequest, recordConsent, type ConsentDecision } from './api';

const expiredMessage =
  'This link has expired or has already been used. Ask the learner to send a new request.';

export function GuardianConsent() {
  const location = useLocation();
  const [displayName, setDisplayName] = useState('');
  const [token, setToken] = useState('');
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const offline = useOfflineStatus();

  useEffect(() => {
    const token = location.hash.slice(1);
    setToken(token);
    window.history.replaceState(window.history.state, '', `${location.pathname}${location.search}`);
    if (!token) {
      setMessage(expiredMessage);
      setLoading(false);
      return;
    }
    void getConsentRequest(token)
      .then((request) => setDisplayName(request.displayName))
      .catch(() => setMessage(expiredMessage))
      .finally(() => setLoading(false));
  }, [location.hash, location.pathname, location.search]);

  async function decide(decision: ConsentDecision) {
    if (!token || offline || submitting) return;
    setSubmitting(true);
    try {
      await recordConsent(token, decision);
      setMessage(
        decision === 'Approved'
          ? 'Thank you. Consent has been recorded.'
          : 'You have declined. The learner will not be able to use Smarter Buddy.',
      );
    } catch {
      setMessage(expiredMessage);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthLayout illustration={<BookOpen size={72} strokeWidth={1.5} />}>
      <GlassCard className="auth-form-card consent-card">
        <h1>Guardian consent</h1>
        <OfflineBanner forceOffline={offline} />
        {loading ? (
          <LoadingPlaceholder />
        ) : message ? (
          <p role="status">{message}</p>
        ) : (
          <>
            <p>{displayName} has asked to use Smarter Buddy.</p>
            <p>
              Smarter Buddy is a free learning app for Grades 8–12. We store your child’s email,
              name, grade, quiz results, lesson progress and goals. We never show ads or sell
              information.
            </p>
            <button
              className="consent-card__privacy"
              type="button"
              onClick={() => setPrivacyOpen(true)}
            >
              Read the Privacy Notice
            </button>
            <label className="auth-checkbox">
              <input
                type="checkbox"
                checked={checked}
                onChange={(event) => setChecked(event.target.checked)}
              />
              <span>
                I am the parent or legal guardian of this learner and I consent to the processing of
                their personal information as described in the Privacy Notice.
              </span>
            </label>
            <div className="consent-card__actions">
              <Button
                disabled={!checked || offline}
                loading={submitting}
                loadingLabel="Saving…"
                onClick={() => void decide('Approved')}
              >
                Give consent
              </Button>
              <Button
                variant="secondary"
                disabled={offline || submitting}
                onClick={() => void decide('Declined')}
              >
                Decline
              </Button>
            </div>
          </>
        )}
      </GlassCard>
      <PrivacyNotice open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </AuthLayout>
  );
}
