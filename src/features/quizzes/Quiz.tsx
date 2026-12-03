import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../../components/layout/AppShell';
import { Button } from '../../components/Button';
import { ErrorMessage } from '../../components/ErrorMessage';
import { GlassCard } from '../../components/layout/GlassCard';
import { LoadingPlaceholder } from '../../components/LoadingPlaceholder';
import { OfflineBanner } from '../../components/OfflineBanner';
import type { QuizAnswer, QuizData } from './api';
import { LeaveQuiz } from './LeaveQuiz';
import { QuizHeader } from './QuizHeader';
const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const },
];
type Props = {
  quiz: QuizData | null;
  loading?: boolean;
  error?: boolean;
  lockedLessonId?: string;
  offline?: boolean;
  onRetry?: () => void;
  onLeave: () => void;
  onSubmit: (answers: QuizAnswer[]) => Promise<{ attemptId: string }>;
};
export function Quiz({
  quiz,
  loading = false,
  error = false,
  lockedLessonId,
  offline = false,
  onRetry,
  onLeave,
  onSubmit,
}: Props) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [unanswered, setUnanswered] = useState<number[]>([]);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);
  const submitted = useRef(false);
  useEffect(() => {
    const back = () => {
      if (!submitted.current) {
        setLeaveOpen(true);
        window.history.pushState({ quizGuard: true }, '', window.location.href);
      }
    };
    window.history.pushState({ quizGuard: true }, '', window.location.href);
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);
  async function submit() {
    if (!quiz || offline || submitting) return;
    const missing = quiz.questions.flatMap((q, i) => (answers[q.id] ? [] : [i + 1]));
    if (missing.length) {
      setUnanswered(missing);
      setSubmitError('');
      return;
    }
    setUnanswered([]);
    setSubmitError('');
    setSubmitting(true);
    try {
      const result = await onSubmit(
        quiz.questions.map((q) => ({ questionId: q.id, selectedOption: answers[q.id]! })),
      );
      submitted.current = true;
      navigate(`/results/${result.attemptId}`, {
        state: { toast: 'Quiz complete. Here is what you can work on next.' },
      });
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : '';
      setSubmitError(
        message.includes("You have reached today's quiz limit")
          ? message
          : 'We could not submit your quiz. Try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <AppShell greeting="" navItems={navItems} showNavigation={false}>
      <OfflineBanner forceOffline={offline} />
      {loading ? (
        <div className="quiz-loading" aria-label="Loading quiz" aria-busy="true">
          <LoadingPlaceholder />
          <LoadingPlaceholder />
          <LoadingPlaceholder />
          <LoadingPlaceholder />
        </div>
      ) : error && lockedLessonId ? (
        <section className="quiz-unavailable">
          <ErrorMessage message="Study the lesson before taking this quiz." />
          <Link to={`/lesson/${lockedLessonId}`}>Go to lesson</Link>
        </section>
      ) : error ? (
        <ErrorMessage message="We could not load this quiz. Try again." onRetry={onRetry} />
      ) : !quiz ? (
        <section className="quiz-unavailable">
          <ErrorMessage message="This quiz is not available yet. Choose another topic." />
          <Link to="/home">Back to topics</Link>
        </section>
      ) : (
        <>
          <QuizHeader
            subject={quiz.topic.subject}
            topicTitle={quiz.topic.title}
            onBack={() => setLeaveOpen(true)}
          />
          <div className="quiz-page">
            {submitError && <ErrorMessage message={submitError} />}
            {unanswered.length > 0 && (
              <div className="quiz-unanswered" role="alert">
                <p>Please answer the remaining questions before submitting.</p>
                <div>
                  {unanswered.map((n) => (
                    <Button key={n} variant="secondary" onClick={() => setIndex(n - 1)}>
                      Question {n}
                    </Button>
                  ))}
                </div>
              </div>
            )}
            <div className="quiz-progress-label">
              <h1>Question {index + 1} of 10</h1>
              <span>{(index + 1) * 10}% Complete</span>
            </div>
            <div
              className="quiz-progress"
              role="progressbar"
              aria-label="Quiz progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={(index + 1) * 10}
            >
              <span style={{ width: `${(index + 1) * 10}%` }} />
            </div>
            <GlassCard className="quiz-question">
              <p>
                {quiz.topic.subject.toUpperCase()} ? {quiz.topic.title.toUpperCase()}
              </p>
              <h2>{quiz.questions[index]!.text}</h2>
            </GlassCard>
            <fieldset className="quiz-options">
              <legend className="sr-only">Choose an answer</legend>
              {quiz.questions[index]!.options.map((option, i) => {
                const id = quiz.questions[index]!.id;
                const label = `${String.fromCharCode(65 + i)}. ${option}`;
                return (
                  <label
                    className={`quiz-option${answers[id] === i + 1 ? ' is-selected' : ''}`}
                    key={label}
                  >
                    <input
                      type="radio"
                      name={`question-${id}`}
                      value={i + 1}
                      checked={answers[id] === i + 1}
                      onChange={() => setAnswers((current) => ({ ...current, [id]: i + 1 }))}
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </fieldset>
            <div className="quiz-navigation">
              {index > 0 && (
                <Button variant="secondary" onClick={() => setIndex((current) => current - 1)}>
                  Previous
                </Button>
              )}
              {index < 9 ? (
                <Button onClick={() => setIndex((current) => current + 1)}>Next</Button>
              ) : (
                <Button
                  onClick={() => void submit()}
                  disabled={offline || submitting}
                  loading={submitting}
                  loadingLabel="Submitting?"
                >
                  Submit quiz
                </Button>
              )}
            </div>
            {submitError && (
              <Button
                onClick={() => void submit()}
                disabled={offline || submitting}
                loading={submitting}
                loadingLabel="Submitting?"
              >
                Try again
              </Button>
            )}
          </div>
          <LeaveQuiz open={leaveOpen} onStay={() => setLeaveOpen(false)} onLeave={onLeave} />
        </>
      )}
    </AppShell>
  );
}
