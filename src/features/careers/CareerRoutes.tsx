import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCareer, getCareers } from './api';
import type { CareerDetailsData, CareerSummary } from './api';
import { CareerDetails } from './CareerDetails';
import { CareerExplorer } from './CareerExplorer';

export function CareerExplorerRoute({ offline }: { offline: boolean }) {
  const [careers, setCareers] = useState<CareerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setCareers(await getCareers());
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <CareerExplorer
      careers={careers}
      loading={loading}
      error={error}
      offline={offline}
      onRetry={() => void load()}
    />
  );
}

export function CareerDetailsRoute({ careerId, offline }: { careerId: string; offline: boolean }) {
  const navigate = useNavigate();
  const [career, setCareer] = useState<CareerDetailsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setCareer(await getCareer(careerId));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [careerId]);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <CareerDetails
      career={career}
      loading={loading}
      error={error}
      offline={offline}
      onRetry={() => void load()}
      onBack={() => navigate('/careers')}
      onCreateGoal={(selected) =>
        navigate('/progress', {
          state: { goalTitle: `Prepare for ${selected.title}`, careerId: selected.id },
        })
      }
    />
  );
}
