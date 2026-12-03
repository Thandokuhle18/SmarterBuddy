import { Link } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader';
import { ErrorMessage } from '../../components/ErrorMessage';
import { GlassCard } from '../../components/layout/GlassCard';
import { AppShell } from '../../components/layout/AppShell';
import { LoadingPlaceholder } from '../../components/LoadingPlaceholder';
import { OfflineBanner } from '../../components/OfflineBanner';
import { TopicCard, type TopicCardData } from '../../components/TopicCard';

export type DashboardGoal = {
  id: string;
  title: string;
  targetScore: number;
  targetDate: string;
  currentScore: number | null;
};

export type DashboardData = {
  topics: TopicCardData[];
  goals: DashboardGoal[];
  upNext: { lessonId: string; title: string; topicTitle: string } | null;
};

type DashboardProps = {
  name: string;
  grade: number;
  data: DashboardData | null;
  loading?: boolean;
  error?: boolean;
  offline?: boolean;
  onRetry: () => void;
};

const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const },
];

export function Dashboard({
  name,
  grade,
  data,
  loading = false,
  error = false,
  offline,
  onRetry,
}: DashboardProps) {
  return (
    <AppShell greeting="" navItems={navItems}>
      <AppHeader />
      <OfflineBanner forceOffline={offline} />
      <div className="dashboard-welcome">
        <div>
          <h1>Hello, {name}!</h1>
          <p>Welcome back to your study workspace</p>
        </div>
        <span className="dashboard-grade">Grade {grade}</span>
      </div>
      {error ? (
        <ErrorMessage message="We could not load your dashboard. Try again." onRetry={onRetry} />
      ) : loading || !data ? (
        <div className="dashboard-loading" aria-label="Loading dashboard" aria-busy="true">
          <LoadingPlaceholder />
          <LoadingPlaceholder />
          <LoadingPlaceholder />
          <LoadingPlaceholder />
        </div>
      ) : (
        <div className="dashboard-content">
          <section aria-labelledby="up-next-heading">
            <h2 id="up-next-heading">Up next</h2>
            {data.upNext ? (
              <GlassCard className="dashboard-up-next">
                <div>
                  <p>{data.upNext.topicTitle}</p>
                  <h2>{data.upNext.title}</h2>
                </div>
                <Link className="button button--primary" to={`/lesson/${data.upNext.lessonId}`}>
                  Continue learning
                </Link>
              </GlassCard>
            ) : (
              <GlassCard className="dashboard-up-next dashboard-up-next--empty">
                <p>
                  Your learning journey starts here. Pick a topic below and start with its lesson.
                </p>
              </GlassCard>
            )}
          </section>

          <section aria-labelledby="topics-heading">
            <h2 id="topics-heading">Your topics</h2>
            {data.topics.length ? (
              <div className="dashboard-topic-grid">
                {data.topics.map((topic) => (
                  <TopicCard key={topic.id} topic={topic} offline={offline} />
                ))}
              </div>
            ) : (
              <GlassCard className="dashboard-empty-topics">
                <p>No quizzes for your grade yet. Check back later.</p>
              </GlassCard>
            )}
          </section>

          <div className="dashboard-secondary-grid">
            <section aria-labelledby="goals-heading">
              <h2 id="goals-heading">Your goals</h2>
              {data.goals.length ? (
                <div className="dashboard-goals">
                  {data.goals.slice(0, 2).map((goal) => (
                    <GlassCard key={goal.id} className="dashboard-goal">
                      <h3>{goal.title}</h3>
                      <p>
                        Target: {goal.targetScore}% by{' '}
                        {new Date(`${goal.targetDate}T00:00:00`).toLocaleDateString('en-ZA', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </p>
                      {goal.currentScore !== null && <p>Now: {goal.currentScore}%</p>}
                    </GlassCard>
                  ))}
                </div>
              ) : (
                <GlassCard className="dashboard-empty-goals">
                  <p>You have no goals yet.</p>
                  <Link to="/progress">Create goal</Link>
                </GlassCard>
              )}
              <Link to="/progress">See all goals</Link>
            </section>
            <section aria-labelledby="careers-heading">
              <h2 id="careers-heading">Explore careers</h2>
              <GlassCard className="dashboard-careers">
                <Link className="button button--secondary" to="/careers">
                  Explore careers
                </Link>
              </GlassCard>
            </section>
          </div>
        </div>
      )}
    </AppShell>
  );
}
