import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { GlassCard } from '../../components/layout/GlassCard';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { OfflineBanner } from '../../components/OfflineBanner';
import { isValidPassword } from '../../lib/rules/password';
import { signUp } from './api';
import { useOfflineStatus } from '../../lib/hooks/useOfflineStatus';

export function SignUp() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    grade: '',
    ageGroup: '',
    guardianName: '',
    guardianEmail: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [privacy, setPrivacy] = useState(false);
  const [loading, setLoading] = useState(false);
  const offline = useOfflineStatus();
  const [message, setMessage] = useState('');
  const update = (key: string, value: string) =>
    setValues((current) => ({ ...current, [key]: value }));
  const errors: Record<string, string> = {
    name:
      values.name.length < 1 || values.name.length > 40
        ? 'Enter a name of 1 to 40 characters.'
        : '',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) ? 'Enter a valid email address.' : '',
    password: !isValidPassword(values.password) ? 'At least 8 characters, including a number.' : '',
    confirm: values.confirm !== values.password ? 'Passwords do not match.' : '',
    grade: !values.grade ? 'Choose your grade.' : '',
    ageGroup:
      values.ageGroup === 'Under 13'
        ? 'You must be 13 or older to use Smarter Buddy.'
        : !values.ageGroup
          ? 'Choose your age group.'
          : '',
    guardianName:
      values.ageGroup === '13 to 17' && !values.guardianName.trim()
        ? 'Enter your guardian’s full name.'
        : '',
    guardianEmail:
      values.ageGroup === '13 to 17' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.guardianEmail)
        ? 'Enter a valid email address for your guardian.'
        : values.ageGroup === '13 to 17' &&
            values.email.toLowerCase() === values.guardianEmail.toLowerCase()
          ? 'Use your guardian’s email, not your own.'
          : '',
  };
  const valid = Object.values(errors).every((error) => !error) && privacy;
  const change =
    (key: string) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      update(key, event.target.value);
  const blur = (key: string) => () => setTouched((current) => ({ ...current, [key]: true }));
  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(Object.fromEntries(Object.keys(errors).map((key) => [key, true])));
    if (!valid || offline) return;
    setLoading(true);
    setMessage('');
    try {
      await signUp({
        name: values.name,
        email: values.email,
        password: values.password,
        grade: values.grade,
        ageGroup: values.ageGroup,
        privacyAccepted: privacy,
        guardianName: values.guardianName || undefined,
        guardianEmail: values.guardianEmail || undefined,
      });
      navigate('/login', {
        state: { banner: 'Check your email and tap the link to verify your account.' },
      });
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Something went wrong. Try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <AuthLayout
      illustration={
        <svg viewBox="0 0 320 220">
          <path
            d="M30 180h260M65 160l65-70 48 45 76-90"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          />
          <circle cx="254" cy="45" r="20" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      }
    >
      <GlassCard className="auth-form-card">
        <h1>Create account</h1>
        <OfflineBanner forceOffline={offline} />
        {message && (
          <p role="alert">
            {message}
            {message === 'This email already has an account. Log in instead?' && (
              <>
                {' '}
                <Link to="/log-in">Log in</Link>
              </>
            )}
          </p>
        )}
        <form onSubmit={submit} noValidate>
          <TextField
            label="Name"
            placeholder="Your first name"
            value={values.name}
            onChange={change('name')}
            onBlur={blur('name')}
            error={touched.name ? errors.name : ''}
          />
          <TextField
            label="Email"
            type="email"
            placeholder="name@example.com"
            value={values.email}
            onChange={change('email')}
            onBlur={blur('email')}
            error={touched.email ? errors.email : ''}
          />
          <TextField
            label="Password"
            type="password"
            placeholder="At least 8 characters"
            value={values.password}
            onChange={change('password')}
            onBlur={blur('password')}
            error={touched.password ? errors.password : ''}
          />
          <TextField
            label="Confirm password"
            type="password"
            placeholder="Type it again"
            value={values.confirm}
            onChange={change('confirm')}
            onBlur={blur('confirm')}
            error={touched.confirm ? errors.confirm : ''}
          />
          <label className="field__label" htmlFor="signup-grade">
            Grade
          </label>
          <select
            id="signup-grade"
            value={values.grade}
            onChange={change('grade')}
            onBlur={blur('grade')}
          >
            <option value="">Choose your grade</option>
            {[8, 9, 10, 11, 12].map((grade) => (
              <option key={grade} value={grade}>
                Grade {grade}
              </option>
            ))}
          </select>
          {touched.grade && errors.grade && <p role="alert">{errors.grade}</p>}
          <label className="field__label" htmlFor="signup-age">
            Age group
          </label>
          <select
            id="signup-age"
            value={values.ageGroup}
            onChange={change('ageGroup')}
            onBlur={blur('ageGroup')}
          >
            <option value="">Choose your age group</option>
            <option>13 to 17</option>
            <option>18 or older</option>
            <option>Under 13</option>
          </select>
          {(touched.ageGroup || values.ageGroup === 'Under 13') && errors.ageGroup && (
            <p role="alert">{errors.ageGroup}</p>
          )}
          {values.ageGroup === '13 to 17' && (
            <>
              <TextField
                label="Guardian’s full name"
                value={values.guardianName}
                onChange={change('guardianName')}
                onBlur={blur('guardianName')}
                error={touched.guardianName ? errors.guardianName : ''}
              />
              <TextField
                label="Guardian’s email"
                type="email"
                value={values.guardianEmail}
                onChange={change('guardianEmail')}
                onBlur={blur('guardianEmail')}
                error={touched.guardianEmail ? errors.guardianEmail : ''}
              />
            </>
          )}
          <label className="auth-checkbox">
            <input
              type="checkbox"
              checked={privacy}
              onChange={(event) => setPrivacy(event.target.checked)}
            />
            I have read the <Link to="/privacy">Privacy Notice</Link> and agree to the processing of
            my personal information as described in it.
          </label>
          {Object.values(errors).every((error) => !error) && !privacy && (
            <p role="alert">Tick the box to continue.</p>
          )}
          <Button
            type="submit"
            loading={loading}
            loadingLabel="Creating…"
            disabled={!valid || offline}
          >
            Create account
          </Button>
          <p>
            <Link to="/login">Log in</Link>
          </p>
        </form>
      </GlassCard>
    </AuthLayout>
  );
}
