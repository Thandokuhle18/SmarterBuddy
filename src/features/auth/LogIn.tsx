import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { GlassCard } from '../../components/layout/GlassCard';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { OfflineBanner } from '../../components/OfflineBanner';
import { logIn, resendVerification } from './api';
import { useOfflineStatus } from '../../lib/hooks/useOfflineStatus';

export function LogIn() {
  const navigate = useNavigate();
  const location = useLocation();
  const banner = (location.state as { banner?: string } | null)?.banner;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const offline = useOfflineStatus();
  const [unverified, setUnverified] = useState(false);
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (offline) return;
    setLoading(true);
    setMessage('');
    setUnverified(false);
    try {
      const result = await logIn(email, password);
      if (result?.verified === false) {
        setUnverified(true);
        setMessage('Please verify your email first.');
        return;
      }
      navigate('/home');
    } catch (error) {
      setMessage(
        error instanceof Error && error.message === 'Too many attempts. Try again in 15 minutes.'
          ? error.message
          : 'We could not sign you in. Check your details and try again.',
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
            d="M36 174h248M64 153l61-59 45 35 84-83"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle cx="255" cy="46" r="22" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      }
    >
      <GlassCard className="auth-form-card">
        <h1>Log in</h1>
        {banner && <p role="status">{banner}</p>}
        <OfflineBanner forceOffline={offline} />
        {message && <p role="alert">{message}</p>}
        <form onSubmit={submit}>
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <Button type="submit" loading={loading} loadingLabel="Logging in…" disabled={offline}>
            Log in
          </Button>
        </form>
        {unverified && (
          <button
            type="button"
            onClick={() => {
              void resendVerification(email).catch(() =>
                setMessage('Something went wrong. Try again.'),
              );
            }}
          >
            Resend email
          </button>
        )}
        <p>
          <Link to="/reset-password">Forgot password?</Link>
        </p>
        <p>
          <Link to="/signup">Create account</Link>
        </p>
      </GlassCard>
    </AuthLayout>
  );
}
