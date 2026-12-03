import { BadgeCheck, CircleAlert, TrendingUp } from 'lucide-react';
import { tokens } from '../theme/tokens';

export type TopicLevel = 'Needs practice' | 'Developing' | 'Strong';

const levelDetails = {
  'Needs practice': {
    className: 'level-badge--needs-practice',
    Icon: CircleAlert,
  },
  Developing: { className: 'level-badge--developing', Icon: TrendingUp },
  Strong: { className: 'level-badge--strong', Icon: BadgeCheck },
} satisfies Record<TopicLevel, { className: string; Icon: typeof CircleAlert }>;

type LevelBadgeProps = { level: TopicLevel };

export function LevelBadge({ level }: LevelBadgeProps) {
  const { className, Icon } = levelDetails[level];
  return (
    <span className={`level-badge ${className}`}>
      <Icon aria-hidden="true" size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
      <span>{level}</span>
    </span>
  );
}
