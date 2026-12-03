import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Quiz } from './Quiz';
import { QuizResults } from './QuizResults';
import { getQuiz, getQuizResult, submitQuiz, QuizLoadError } from './api';
import type { QuizData, QuizResult } from './api';

export function QuizRoute({ topicId, offline }: { topicId: string; offline: boolean }) {
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lockedLessonId, setLockedLessonId] = useState<string | undefined>();
  const [submissionId] = useState(() => crypto.randomUUID());
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    setLockedLessonId(undefined);
    try {
      setQuiz(await getQuiz(topicId));
    } catch (cause) {
      setError(true);
      if (cause instanceof QuizLoadError) setLockedLessonId(cause.lessonId);
    } finally {
      setLoading(false);
    }
  }, [topicId]);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <Quiz
      quiz={quiz}
      loading={loading}
      error={error}
      lockedLessonId={lockedLessonId}
      offline={offline}
      onRetry={() => void load()}
      onLeave={() => navigate('/home')}
      onSubmit={(answers) => submitQuiz(topicId, submissionId, answers)}
    />
  );
}

export function QuizResultsRoute({
  attemptId,
  offline,
  toast,
}: {
  attemptId: string;
  offline: boolean;
  toast?: string;
}) {
  const [result, setResult] = useState<QuizResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    setNotFound(false);
    try {
      setResult(await getQuizResult(attemptId));
    } catch (cause) {
      setResult(null);
      if (cause instanceof Error && cause.message === 'We could not find these results.')
        setNotFound(true);
      else setError(true);
    } finally {
      setLoading(false);
    }
  }, [attemptId]);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <QuizResults
      result={result}
      loading={loading}
      error={error}
      notFound={notFound}
      offline={offline}
      toast={toast}
      onRetry={() => void load()}
    />
  );
}
