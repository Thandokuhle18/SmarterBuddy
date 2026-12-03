import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GlassCard } from '../../components/layout/GlassCard';
import type { CareerSummary } from './api';

export function CareerCard({ career }: { career: CareerSummary }) {
  return (
    <GlassCard className="career-card">
      <Link to={`/career/${career.id}`} aria-label={`Learn more about ${career.title}`}>
        <div className="career-card__heading">
          <h2>{career.title}</h2>
          <span>{career.field}</span>
        </div>
        <p>{career.description}</p>
        <span className="career-card__link">
          <span>Learn more</span> <ArrowRight aria-hidden="true" size={20} />
        </span>
      </Link>
    </GlassCard>
  );
}
