import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorMessage } from '../components/ErrorMessage';
import { OfflineBanner } from '../components/OfflineBanner';
import { PrivacyNotice } from '../components/modals/PrivacyNotice';
import { Toast } from '../components/Toast';
import { AuthLayout } from '../components/layout/AuthLayout';
import { messages } from '../lib/messages';

type WelcomeProps = { error?: boolean; offline?: boolean; toast?: string; onRetry?: () => void };

export function Welcome({ error = false, offline = false, toast, onRetry }: WelcomeProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="welcome-page">
      <AuthLayout
        illustration={
          <svg viewBox="0 0 180 136" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M90 37c-18-13-40-14-61-8v76c22-6 43-4 61 9m0-77c18-13 40-14 61-8v76c-22-6-43-4-61 9m0-77v77" />
            <path d="M43 49c12-2 24-1 34 4m-34 12c12-2 24-1 34 4m26-20c10-5 22-6 34-4m-34 28c10-5 22-6 34-4" />
            <path d="M89 29c-3-8-2-14 2-20 6 7 7 14 2 21m-3-7-8-7m10 11 8-9" />
          </svg>
        }
      >
        {offline && <OfflineBanner forceOffline />}
        <section className="welcome-copy">
          <h1>{messages.welcomeHeading}</h1>
          <p>{messages.welcomeSupporting}</p>
        </section>
        <div className="welcome-actions">
          {error && <ErrorMessage onRetry={onRetry ?? (() => undefined)} />}
          <nav className="welcome-links" aria-label="Account">
            <Link className="button button--primary min-h-[var(--sb-button-height)]" to="/sign-up">
              {messages.createAccount}
            </Link>
            <Link className="button button--secondary min-h-[var(--sb-button-height)]" to="/log-in">
              {messages.logIn}
            </Link>
          </nav>
          <button className="text-link" type="button" onClick={() => setPrivacyOpen(true)}>
            {messages.privacyNotice}
          </button>
        </div>
      </AuthLayout>
      <PrivacyNotice open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      {toast && <Toast message={toast} />}
    </div>
  );
}
