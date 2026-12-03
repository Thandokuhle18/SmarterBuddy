import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader';
import { AppShell } from '../../components/layout/AppShell';
import { GlassCard } from '../../components/layout/GlassCard';
import { OfflineBanner } from '../../components/OfflineBanner';
import type { ProgressData } from './api';
import { GoalForm } from './GoalForm';
import { GoalCard } from './GoalCard';
import { ResultCard } from './ResultCard';

export function Progress({
  name,
  grade,
  data,
  loading,
  error,
  offline,
  toast,
  initialTitle,
  careerId,
  onRetry,
  onSave,
  onCancel,
}: {
  name: string;
  grade: number;
  data: ProgressData | null;
  loading: boolean;
  error: boolean;
  offline: boolean;
  toast?: string;
  initialTitle?: string;
  careerId?: string;
  onRetry: () => void;
  onSave: (goal: {
    title: string;
    topicId: string;
    targetScore: number;
    targetDate: string;
    careerId?: string;
  }) => Promise<void>;
  onCancel: (id: string) => Promise<void>;
}) {
  const [formOpen, setFormOpen] = useState(Boolean(initialTitle));
  const [notice, setNotice] = useState(toast ?? '');
  const [cancellingId, setCancellingId] = useState('');
  const activeCount = data?.goals.filter((goal) => goal.status === 'Active').length ?? 0;
  const save = async (goal: {
    title: string;
    topicId: string;
    targetScore: number;
    targetDate: string;
    careerId?: string;
  }) => {
    try {
      await onSave(goal);
      setFormOpen(false);
      setNotice('Your goal has been saved.');
      onRetry();
    } catch {
      throw new Error('save_failed');
    }
  };
  const cancel = async (id: string) => {
    setCancellingId(id);
    try {
      await onCancel(id);
      setNotice('Goal cancelled.');
      onRetry();
    } finally {
      setCancellingId('');
    }
  };
  return (
    <AppShell
      greeting={`Hello, ${name}!`}
      navItems={[
        { label: 'Home', href: '/home', icon: 'home' },
        { label: 'Progress', href: '/progress', icon: 'award' },
        { label: 'Careers', href: '/careers', icon: 'compass' },
      ]}
    >
      <OfflineBanner forceOffline={offline} />
      <AppHeader />
      <header className="page-heading">
        <h1>Your progress</h1>
        <p>Topic mastery, lessons completed, and active goals.</p>
      </header>
      {notice && (
        <p role="status" className="success-message">
          {notice}
        </p>
      )}
      {loading ? (
        <div className="progress-loading" aria-label="Loading progress">
          <span />
          <span />
          <span />
        </div>
      ) : error ? (
        <div role="alert" className="error-message">
          <p>We could not load your progress. Try again.</p>
          <button onClick={onRetry}>Try again</button>
        </div>
      ) : (
        data && (
          <>
            <section className="progress-section" aria-labelledby="topic-results-heading">
              <div className="section-heading">
                <h2 id="topic-results-heading">Topic results</h2>
                <span>Non-averaged scores</span>
              </div>
              {data.results.length ? (
                <div className="progress-results">
                  {data.results.map((result) => (
                    <ResultCard key={result.topicId} result={result} />
                  ))}
                </div>
              ) : (
                <GlassCard>
                  <p>Complete your first quiz to see your progress.</p>
                  <Link to="/home">Go to topics</Link>
                </GlassCard>
              )}
            </section>
            <section className="progress-section" aria-labelledby="completed-lessons-heading">
              <h2 id="completed-lessons-heading">Completed lessons</h2>
              {data.lessons.length ? (
                <div className="progress-lessons">
                  {data.lessons.map((lesson) => (
                    <GlassCard key={lesson.id}>
                      <strong>{lesson.title}</strong>
                      <time dateTime={lesson.completedAt}>
                        {new Intl.DateTimeFormat('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                          timeZone: 'UTC',
                        }).format(new Date(lesson.completedAt))}
                      </time>
                    </GlassCard>
                  ))}
                </div>
              ) : null}
            </section>
            <section className="progress-section" aria-labelledby="goals-heading">
              <div className="section-heading">
                <h2 id="goals-heading">Your goals</h2>
                <span>{activeCount} / 5 active</span>
              </div>
              {data.goals.length ? (
                <div className="progress-goals">
                  {data.goals.map((goal) => (
                    <GoalCard key={goal.id} goal={goal} onCancel={(id) => void cancel(id)} />
                  ))}
                </div>
              ) : (
                <GlassCard>
                  <p>You have no goals yet. Create your first goal.</p>
                </GlassCard>
              )}
              {cancellingId && (
                <span className="visually-hidden" role="status">
                  Cancelling goal…
                </span>
              )}
              {!formOpen && (
                <button
                  className="button button--secondary"
                  type="button"
                  onClick={() => setFormOpen(true)}
                >
                  Create goal
                </button>
              )}
              {formOpen && (
                <GoalForm
                  topics={data.topics}
                  activeCount={activeCount}
                  offline={offline}
                  initialTitle={initialTitle}
                  careerId={careerId}
                  onSave={save}
                  onCancel={() => setFormOpen(false)}
                />
              )}
            </section>
          </>
        )
      )}
      <span className="visually-hidden">Grade {grade}</span>
    </AppShell>
  );
}
