import { useMemo, useState } from 'react';
import { AppHeader } from '../../components/AppHeader';
import { AppShell } from '../../components/layout/AppShell';
import { GlassCard } from '../../components/layout/GlassCard';
import { OfflineBanner } from '../../components/OfflineBanner';
import type { CareerSummary } from './api';
import { CareerCard } from './CareerCard';

const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const },
];

export function CareerExplorer({
  careers,
  loading,
  error,
  offline,
  onRetry,
}: {
  careers: CareerSummary[];
  loading: boolean;
  error?: boolean;
  offline?: boolean;
  onRetry: () => void;
}) {
  const [search, setSearch] = useState('');
  const filtered = useMemo(() => {
    const term = search.trim().toLocaleLowerCase();
    return careers.filter((career) =>
      `${career.title} ${career.field}`.toLocaleLowerCase().includes(term),
    );
  }, [careers, search]);
  return (
    <AppShell greeting="" navItems={navItems}>
      <AppHeader />
      <OfflineBanner forceOffline={offline} />
      <header className="page-heading">
        <h1>Explore careers</h1>
        <p>Discover career paths, required subjects, and next steps.</p>
      </header>
      {!loading && !error && (
        <label className="career-search">
          <span className="visually-hidden">Search careers or interests</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search careers or interests"
          />
        </label>
      )}
      {loading ? (
        <div className="career-loading" aria-label="Loading careers">
          {[1, 2, 3].map((item) => (
            <span key={item} />
          ))}
        </div>
      ) : error ? (
        <div role="alert" className="error-message">
          <p>We could not load careers. Try again.</p>
          <button onClick={onRetry}>Try again</button>
        </div>
      ) : careers.length === 0 ? (
        <GlassCard>
          <p>There are no careers to show yet. Check back later.</p>
        </GlassCard>
      ) : filtered.length === 0 ? (
        <GlassCard>
          <p>No careers found. Try another search.</p>
        </GlassCard>
      ) : (
        <div className="career-grid">
          {filtered.map((career) => (
            <CareerCard key={career.id} career={career} />
          ))}
        </div>
      )}
    </AppShell>
  );
}
