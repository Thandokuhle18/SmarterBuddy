import { GlassCard } from '../../components/layout/GlassCard';
import type { TopicProgress } from '../../lib/rules/progress';

export function ResultCard({ result }: { result: TopicProgress }) {
  return (
    <GlassCard className="progress-result-card">
      <div className="progress-result-card__top">
        <div>
          <p>{result.subject}</p>
          <h3>{result.title}</h3>
        </div>
        <span
          className={`level-badge level-badge--${result.level.toLowerCase().replace(' ', '-')}`}
        >
          {result.level}
        </span>
      </div>
      <div className="progress-result-card__scores">
        <div>
          <span>Latest score</span>
          <strong>{result.latestScore}%</strong>
        </div>
        <span>
          {result.previousScore === null ? 'First attempt' : `Previous: ${result.previousScore}%`}
        </span>
      </div>
    </GlassCard>
  );
}
