import { useCallback, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { getProgress, createGoal, cancelGoal } from './api';
import type { ProgressData } from './api';
import { Progress } from './Progress';

export function ProgressRoute({
  name,
  grade,
  offline,
}: {
  name: string;
  grade: number;
  offline: boolean;
}) {
  const location = useLocation();
  const goalState = location.state as { goalTitle?: string; careerId?: string } | null;
  const [data, setData] = useState<ProgressData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setData(await getProgress(grade));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [grade]);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <Progress
      name={name}
      grade={grade}
      data={data}
      loading={loading}
      error={error}
      offline={offline}
      toast={(location.state as { toast?: string } | null)?.toast}
      initialTitle={goalState?.goalTitle}
      careerId={goalState?.careerId}
      onRetry={() => void load()}
      onSave={createGoal}
      onCancel={cancelGoal}
    />
  );
}
