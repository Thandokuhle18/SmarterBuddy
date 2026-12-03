import { ArrowUpRight, Circle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from './Button';
import { GlassCard } from './layout/GlassCard';
import { LevelBadge, type TopicLevel } from './LevelBadge';
import type { StudyState } from '../lib/rules/studyState';

export type TopicCardData = {
  id: string;
  lessonId: string;
  subject: string;
  title: string;
  level: TopicLevel | null;
  studyState: StudyState;
};

const actions: Record<
  StudyState,
  { label: string; message?: string; destination: 'lesson' | 'quiz' }
> = {
  'lesson-needed': {
    label: 'Start lesson',
    message: 'Study the lesson first.',
    destination: 'lesson',
  },
  'quiz-ready': { label: 'Start quiz', destination: 'quiz' },
  'study-again': {
    label: 'Study lesson again',
    message: 'Study the lesson again before your next try.',
    destination: 'lesson',
  },
  'retake-ready': { label: 'Retake quiz', destination: 'quiz' },
};

type TopicCardProps = { topic: TopicCardData; offline?: boolean };

export function TopicCard({ topic, offline = false }: TopicCardProps) {
  const action = actions[topic.studyState];
  const href = action.destination === 'lesson' ? `/lesson/${topic.lessonId}` : `/quiz/${topic.id}`;
  const quizUnavailableOffline = offline && action.destination === 'quiz';

  const card = (
    <GlassCard className={`topic-card${quizUnavailableOffline ? ' topic-card--disabled' : ''}`}>
      <div className="topic-card__body">
        <p className="topic-card__subject">{topic.subject}</p>
        <h3>{topic.title}</h3>
        {topic.level ? (
          <LevelBadge level={topic.level} />
        ) : (
          <span className="level-badge level-badge--not-started">
            <Circle aria-hidden="true" size="20" strokeWidth="1.75" />
            <span>Not started</span>
          </span>
        )}
        {action.message && <p className="topic-card__message">{action.message}</p>}
      </div>
      <span className="topic-card__action">
        {quizUnavailableOffline ? (
          <Button disabled>{action.label}</Button>
        ) : (
          <>
            <span>{action.label}</span>
            <ArrowUpRight aria-hidden="true" size="20" strokeWidth="1.75" />
          </>
        )}
      </span>
    </GlassCard>
  );

  if (quizUnavailableOffline) {
    return (
      <div className="topic-card-link" aria-disabled="true">
        {card}
      </div>
    );
  }
  return (
    <Link className="topic-card-link" to={href} aria-label={action.label}>
      {card}
    </Link>
  );
}
