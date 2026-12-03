import { GlassCard } from '../../components/layout/GlassCard';

export type GoalView = {
  id: string;
  title: string;
  topicTitle: string;
  targetScore: number;
  targetDate: string;
  currentScore: number | null;
  status: 'Active' | 'Completed' | 'Cancelled';
  careerTitle: string | null;
};

export function GoalCard({ goal, onCancel }: { goal: GoalView; onCancel: (id: string) => void }) {
  const passed =
    goal.status === 'Active' && goal.targetDate < new Date().toLocaleDateString('en-CA');
  const formattedDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${goal.targetDate}T00:00:00Z`));
  return (
    <GlassCard className="progress-goal-card">
      <div className="progress-goal-card__heading">
        <div>
          <h3>{goal.title}</h3>
          <p>Topic: {goal.topicTitle}</p>
        </div>
        <span className={`goal-status goal-status--${goal.status.toLowerCase()}`}>
          {goal.status}
        </span>
      </div>
      {goal.careerTitle && <p className="goal-career">Career: {goal.careerTitle}</p>}
      {passed && <p className="goal-date-passed">Date passed</p>}
      <div className="progress-goal-card__scores">
        <span>
          Target: {goal.targetScore}% by {formattedDate}
        </span>
        {goal.currentScore !== null && <strong>Now: {goal.currentScore}%</strong>}
      </div>
      {goal.status === 'Active' && (
        <button
          type="button"
          className="button button--text-danger"
          onClick={() => onCancel(goal.id)}
        >
          Cancel goal
        </button>
      )}
    </GlassCard>
  );
}
