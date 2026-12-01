import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ErrorMessage } from '../components/ErrorMessage';
import { OfflineBanner } from '../components/OfflineBanner';
import { PrivacyNotice } from '../components/modals/PrivacyNotice';
import { PublicHeader } from '../components/PublicHeader';
import { Toast } from '../components/Toast';
import { messages } from '../lib/messages';

type WelcomeProps = { error?: boolean; offline?: boolean; toast?: string; onRetry?: () => void };

export function Welcome({ error = false, offline = false, toast, onRetry }: WelcomeProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <div className="welcome-screen">
      <PublicHeader />
      {offline && <OfflineBanner forceOffline />}
      <main className="welcome-main">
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
      </main>
      <PrivacyNotice open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
      {toast && <Toast message={toast} />}
    </div>
  );
}
