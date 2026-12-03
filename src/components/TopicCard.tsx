import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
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

type TopicCardProps = { topic: TopicCardData };

export function TopicCard({ topic }: TopicCardProps) {
  const action = actions[topic.studyState];
  const href = action.destination === 'lesson' ? `/lesson/${topic.lessonId}` : `/quiz/${topic.id}`;

  return (
    <Link className="topic-card-link" to={href} aria-label={action.label}>
      <GlassCard className="topic-card">
        <div className="topic-card__body">
          <p className="topic-card__subject">{topic.subject}</p>
          <h3>{topic.title}</h3>
          {topic.level ? <LevelBadge level={topic.level} /> : <span>Not started</span>}
          {action.message && <p className="topic-card__message">{action.message}</p>}
        </div>
        <span className="topic-card__action">
          <span>{action.label}</span>
          <ArrowUpRight aria-hidden="true" size="20" strokeWidth="1.75" />
        </span>
      </GlassCard>
    </Link>
  );
}
