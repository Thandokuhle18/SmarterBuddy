import { Link } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader';
import { AppShell } from '../../components/layout/AppShell';
import { GlassCard } from '../../components/layout/GlassCard';
import { OfflineBanner } from '../../components/OfflineBanner';
import { isRecentlyVerified } from '../../lib/rules/career';
import type { CareerDetailsData } from './api';

const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const, end: false },
];

function safeHttpUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

export function CareerDetails({
  career,
  loading,
  error,
  offline,
  onRetry,
  onCreateGoal,
  onBack,
}: {
  career: CareerDetailsData | null;
  loading: boolean;
  error?: boolean;
  offline?: boolean;
  onRetry: () => void;
  onCreateGoal: (career: CareerDetailsData) => void;
  onBack: () => void;
}) {
  return (
    <AppShell greeting="" navItems={navItems}>
      <AppHeader back onBack={onBack} />
      <OfflineBanner forceOffline={offline} />
      <Link className="career-back-link" to="/careers">
        ‹&nbsp; Back to careers
      </Link>
      {loading ? (
        <div className="career-detail-loading" aria-label="Loading career details">
          <span />
          <span />
          <span />
        </div>
      ) : error ? (
        <div role="alert" className="error-message">
          <p>We could not load this career. Try again.</p>
          <button onClick={onRetry}>Try again</button>
        </div>
      ) : !career ? (
        <GlassCard className="career-removed">
          <p>This career is no longer available.</p>
          <Link to="/careers">Back to careers</Link>
        </GlassCard>
      ) : (
        <>
          <GlassCard className="career-detail-intro">
            <div className="career-detail-intro__heading">
              <h1>{career.title}</h1>
              <span>{career.field}</span>
            </div>
            <p>{career.description}</p>
          </GlassCard>
          <GlassCard className="career-detail-section">
            <h2>What you would do</h2>
            <p>{career.responsibilities}</p>
          </GlassCard>
          <GlassCard className="career-detail-section">
            <h2>School subjects that help</h2>
            <p>Curriculum choices in Grades 10–12 providing a solid theoretical foundation:</p>
            <ul className="career-subjects">
              {career.relevantSubjects
                .split(';')
                .map((subject) => subject.trim())
                .filter(Boolean)
                .map((subject) => (
                  <li key={subject}>{subject}</li>
                ))}
            </ul>
          </GlassCard>
          <GlassCard className="career-detail-section">
            <h2>Typical qualifications and study routes</h2>
            <p>{career.qualifications}</p>
          </GlassCard>
          {career.alternativeRoutes?.trim() && (
            <GlassCard className="career-detail-section">
              <h2>Other routes</h2>
              <p>{career.alternativeRoutes}</p>
            </GlassCard>
          )}
          <GlassCard className="career-detail-source">
            <div>
              <span>Source</span>
              {safeHttpUrl(career.sourceUrl) ? (
                <a href={safeHttpUrl(career.sourceUrl)!} target="_blank" rel="noopener noreferrer">
                  Published admission requirements
                </a>
              ) : (
                <span>Published admission requirements</span>
              )}
            </div>
            <div>
              <span>Last verified</span>
              <time dateTime={career.lastVerifiedAt}>
                {new Intl.DateTimeFormat('en-GB', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  timeZone: 'UTC',
                }).format(new Date(`${career.lastVerifiedAt}T00:00:00Z`))}
              </time>
            </div>
          </GlassCard>
          {!isRecentlyVerified(career.lastVerifiedAt) && (
            <GlassCard className="career-verification-warning" role="note">
              <span aria-hidden="true">ⓘ</span>
              <p>
                Some requirements have not been verified recently. Confirm them with the institution
                before making a decision.
              </p>
            </GlassCard>
          )}
          <GlassCard className="career-guidance">
            <p>
              Requirements vary between institutions. Smarter Buddy cannot promise admission or a
              job.
            </p>
          </GlassCard>
          <button
            className="button button--primary"
            type="button"
            onClick={() => onCreateGoal(career)}
          >
            Create goal <span aria-hidden="true">→</span>
          </button>
        </>
      )}
    </AppShell>
  );
}
