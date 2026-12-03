import type { ReactNode } from 'react';
import { PublicHeader } from '../PublicHeader';

type AuthLayoutProps = { children: ReactNode; illustration: ReactNode };

export function AuthLayout({ children, illustration }: AuthLayoutProps) {
  return (
    <div className="auth-layout">
      <div className="auth-bubbles" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="auth-layout__card">
        <section className="auth-layout__brand" aria-label="Smarter Buddy">
          <PublicHeader />
          <div className="auth-layout__illustration" aria-hidden="true">
            {illustration}
          </div>
        </section>
        <svg
          className="auth-layout__curve"
          viewBox="0 0 220 800"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0h86c-1 89 41 139 90 201 54 68 55 166 5 234-46 64-91 124-91 215 0 53 27 109 76 150H0z" />
        </svg>
        <svg
          className="auth-layout__curve auth-layout__curve--phone"
          viewBox="0 0 360 260"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0 0h360v184c-46 28-103 48-174 45-75-3-123 1-186-20z" />
        </svg>
        <section className="auth-layout__panel">
          <div className="auth-layout__panel-content">{children}</div>
        </section>
      </div>
    </div>
  );
}
