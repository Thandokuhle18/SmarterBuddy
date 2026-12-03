import { Link } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader';
import { ErrorMessage } from '../../components/ErrorMessage';
import { GlassCard } from '../../components/layout/GlassCard';
import { AppShell } from '../../components/layout/AppShell';
import { LoadingPlaceholder } from '../../components/LoadingPlaceholder';
import { OfflineBanner } from '../../components/OfflineBanner';
import { LevelBadge } from '../../components/LevelBadge';
import { Toast } from '../../components/Toast';
import type { QuizResult } from './api';
const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const },
];
type Props = {
  result: QuizResult | null;
  loading?: boolean;
  error?: boolean;
  notFound?: boolean;
  offline?: boolean;
  toast?: string;
  onRetry?: () => void;
};
const sentences = {
  'Needs practice': 'This topic needs more practice. A short lesson can help.',
  Developing: 'You are getting there. A short lesson can help you improve.',
  Strong: 'Great work! You know this topic well.',
};
export function QuizResults({
  result,
  loading = false,
  error = false,
  notFound = false,
  offline = false,
  toast,
  onRetry,
}: Props) {
  return (
    <AppShell greeting="" navItems={navItems}>
      <AppHeader />
      <OfflineBanner forceOffline={offline} />
      {toast && <Toast message={toast} />}
      {loading ? (
        <div className="quiz-results-loading" aria-label="Loading results" aria-busy="true">
          <LoadingPlaceholder />
          <LoadingPlaceholder />
        </div>
      ) : error ? (
        <ErrorMessage message="We could not load your results. Try again." onRetry={onRetry} />
      ) : notFound || !result ? (
        <section className="quiz-results-not-found">
          <ErrorMessage message="We could not find these results." />
          <Link to="/home">Back to home</Link>
        </section>
      ) : (
        <main className="quiz-results-page">
          <header className="quiz-results-heading">
            <h1>Your results</h1>
            <p>
              {result.subject} ? {result.topicTitle}
            </p>
          </header>
          <GlassCard className="quiz-result-card">
            <p className="quiz-result-score">{result.score}%</p>
            <p className="quiz-result-correct">{result.correctCount} out of 10 correct</p>
            <LevelBadge level={result.level} />
            <p>{sentences[result.level]}</p>
            {result.previousScore !== null && (
              <p className="quiz-previous-score">Previous score: {result.previousScore}%</p>
            )}
          </GlassCard>
          {result.recommendation === 'lesson' && result.lesson && (
            <GlassCard className="quiz-recommended-lesson">
              <p className="quiz-eyebrow">Recommended lesson</p>
              <h2>{result.lesson.title}</h2>
              <p>
                {result.subject} ? {result.topicTitle}
              </p>
              <Link className="button button--primary" to={`/lesson/${result.lesson.id}`}>
                {result.previousScore === null ? 'Start lesson' : 'Study lesson again'}
              </Link>
            </GlassCard>
          )}
          {typeof result.recommendation === 'object' && (
            <GlassCard className="quiz-recommended-lesson">
              <p>{result.recommendation.message}</p>
              <Link className="button button--primary" to="/home">
                Choose another topic
              </Link>
            </GlassCard>
          )}
          {result.recommendation === 'none' && (
            <Link className="button button--primary" to="/home">
              Choose another topic
            </Link>
          )}
          <Link className="quiz-progress-link" to="/progress">
            View progress
          </Link>
        </main>
      )}
    </AppShell>
  );
}
