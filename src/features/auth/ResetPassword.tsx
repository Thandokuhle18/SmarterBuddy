import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { GlassCard } from '../../components/layout/GlassCard';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { isValidPassword } from '../../lib/rules/password';
import { requestPasswordReset, updatePassword, verifyPasswordRecovery } from './api';
import { OfflineBanner } from '../../components/OfflineBanner';
import { useOfflineStatus } from '../../lib/hooks/useOfflineStatus';

export function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const tokenHash = params.get('token_hash');
  const modeB = Boolean(tokenHash);
  useEffect(() => {
    if (!tokenHash) return;
    void verifyPasswordRecovery(tokenHash).catch(() =>
      setMessage('This link has expired. Request a new one.'),
    );
  }, [tokenHash]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [passwordTouched, setPasswordTouched] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const offline = useOfflineStatus();
  const passwordError = !isValidPassword(password)
    ? 'At least 8 characters, including a number.'
    : '';
  const confirmError = confirm !== password ? 'Passwords do not match.' : '';
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (offline) return;
    setLoading(true);
    try {
      if (modeB) {
        if (!isValidPassword(password) || password !== confirm) return;
        await updatePassword(password);
        navigate('/login', {
          state: { banner: 'Your password has been changed. Log in with your new password.' },
        });
      } else {
        await requestPasswordReset(email);
        setMessage('If an account exists for this email, we have sent a reset link.');
      }
    } catch {
      setMessage(
        modeB
          ? 'This link has expired. Request a new one.'
          : 'If an account exists for this email, we have sent a reset link.',
      );
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout
      illustration={
        <svg viewBox="0 0 320 220">
          <path
            d="M58 154h204M92 127a68 68 0 1 1 130 0"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
        </svg>
      }
    >
      <GlassCard className="auth-form-card">
        <h1>{modeB ? 'Choose a new password' : 'Reset your password'}</h1>
        {message && <p role="status">{message}</p>}
        <OfflineBanner forceOffline={offline} />
        <form onSubmit={submit}>
          {modeB ? (
            <>
              <TextField
                label="New password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                onBlur={() => setPasswordTouched(true)}
                error={passwordTouched ? passwordError : ''}
              />
              <TextField
                label="Confirm new password"
                type="password"
                value={confirm}
                onChange={(event) => setConfirm(event.target.value)}
                onBlur={() => setConfirmTouched(true)}
                error={confirmTouched ? confirmError : ''}
              />
            </>
          ) : (
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          )}
          <Button type="submit" loading={loading} loadingLabel={modeB ? 'Saving…' : 'Sending…'}>
            {modeB ? 'Save password' : 'Send link'}
          </Button>
        </form>
        {modeB && message.includes('expired') && (
          <button type="button" onClick={() => navigate('/reset-password')}>
            Request new link
          </button>
        )}
        <p>
          <Link to="/login">Back to log in</Link>
        </p>
      </GlassCard>
    </AuthLayout>
  );
}
