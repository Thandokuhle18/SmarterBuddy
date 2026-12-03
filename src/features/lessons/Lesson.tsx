import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AppHeader } from '../../components/AppHeader';
import { Button } from '../../components/Button';
import { ErrorMessage } from '../../components/ErrorMessage';
import { GlassCard } from '../../components/layout/GlassCard';
import { AppShell } from '../../components/layout/AppShell';
import { OfflineBanner } from '../../components/OfflineBanner';
import { LoadingPlaceholder } from '../../components/LoadingPlaceholder';
import { TextField } from '../../components/TextField';
import { Toast } from '../../components/Toast';

export type LessonViewData = {
  id: string;
  topicId: string;
  subject: string;
  topicTitle: string;
  title: string;
  content: string;
  example: string;
  practiceQuestion: string;
  startedAt: string;
  minStudySeconds: number;
  completed: boolean;
  hasAttempts: boolean;
};

type LessonProps = {
  lesson: LessonViewData | null;
  onSubmitPractice: (lessonId: string, answer: string) => Promise<string>;
  onComplete: (lessonId: string) => Promise<unknown>;
  offline?: boolean;
  now?: number;
  loading?: boolean;
};

const navItems = [
  { label: 'Home', href: '/home', icon: 'home' as const },
  { label: 'Progress', href: '/progress', icon: 'award' as const },
  { label: 'Careers', href: '/careers', icon: 'compass' as const },
];

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${minutes}:${String(remaining).padStart(2, '0')}`;
}

function paragraphs(text: string) {
  return text
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>);
}

export function Lesson({
  lesson,
  onSubmitPractice,
  onComplete,
  offline = false,
  now,
  loading = false,
}: LessonProps) {
  const [answer, setAnswer] = useState('');
  const [practiceAnswer, setPracticeAnswer] = useState<string | null>(null);
  const [readToEnd, setReadToEnd] = useState(false);
  const [completed, setCompleted] = useState(lesson?.completed ?? false);
  const [pending, setPending] = useState<'practice' | 'complete' | null>(null);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const [clock, setClock] = useState(now ?? Date.now());
  const readerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (now !== undefined) {
      setClock(now);
      return;
    }
    const timer = window.setInterval(() => setClock(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [now]);

  useEffect(() => {
    const reader = readerRef.current;
    if (reader && reader.scrollHeight > 0 && reader.scrollHeight <= reader.clientHeight) {
      setReadToEnd(true);
    }
  }, [lesson?.id]);

  useEffect(() => {
    setCompleted(lesson?.completed ?? false);
  }, [lesson?.id, lesson?.completed]);

  if (!lesson) {
    return (
      <AppShell greeting="" navItems={navItems}>
        <AppHeader back />
        <OfflineBanner forceOffline={offline} />
        {loading ? (
          <div className="lesson-loading" aria-label="Loading lesson" aria-busy="true">
            <LoadingPlaceholder />
            <LoadingPlaceholder />
            <LoadingPlaceholder />
            <LoadingPlaceholder />
          </div>
        ) : (
          <>
            <ErrorMessage message="This lesson is not available." />
            <Link to="/home">Back to home</Link>
          </>
        )}
      </AppShell>
    );
  }

  const activeLesson = lesson;
  const availableAt = Date.parse(activeLesson.startedAt) + activeLesson.minStudySeconds * 1000;
  const secondsRemaining = Math.max(0, Math.ceil((availableAt - clock) / 1000));
  const canComplete = readToEnd && practiceAnswer !== null && secondsRemaining === 0 && !offline;
  const finishHelper = completed
    ? ''
    : !readToEnd
      ? 'Read to the end of the lesson to finish.'
      : practiceAnswer === null
        ? 'Try the practice question to finish.'
        : secondsRemaining > 0
          ? `You can finish this lesson in ${formatTime(secondsRemaining)}.`
          : '';

  async function showPracticeAnswer() {
    setError('');
    setPending('practice');
    try {
      const returnedAnswer = await onSubmitPractice(activeLesson.id, answer.trim());
      setPracticeAnswer(returnedAnswer);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : '';
      setError(
        message === 'Try the practice question first.' ||
          message === 'This lesson is not available.'
          ? message
          : 'We could not save your lesson progress. Try again.',
      );
    } finally {
      setPending(null);
    }
  }

  async function markComplete() {
    setError('');
    setPending('complete');
    try {
      await onComplete(activeLesson.id);
      setCompleted(true);
      setToast(
        activeLesson.hasAttempts
          ? 'Lesson completed. Take the quiz again to see how much you have improved.'
          : 'Lesson completed. Now take the quiz to see what you have learnt.',
      );
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : '';
      setError(
        message === 'Try the practice question first.' ||
          message === 'Take a little more time with this lesson before you finish.'
          ? message
          : 'We could not save your lesson progress. Try again.',
      );
    } finally {
      setPending(null);
    }
  }

  return (
    <AppShell greeting="" navItems={navItems}>
      <AppHeader back />
      <OfflineBanner forceOffline={offline} />
      <div className="lesson-page">
        <header className="lesson-heading">
          <p>
            {lesson.subject} · {lesson.topicTitle}
          </p>
          <h1>{lesson.title}</h1>
        </header>
        {error && <ErrorMessage message={error} />}
        {/* eslint-disable jsx-a11y/no-noninteractive-element-interactions, jsx-a11y/no-noninteractive-tabindex -- focusable scroll region supports keyboard reading */}
        <div
          ref={readerRef}
          role="region"
          aria-label="Lesson content"
          className="lesson-reader"
          onScroll={(event) => {
            const { scrollTop, clientHeight, scrollHeight } = event.currentTarget;
            if (scrollTop + clientHeight >= scrollHeight - 8) setReadToEnd(true);
          }}
          onKeyUp={(event) => {
            if (event.key === 'End') setReadToEnd(true);
          }}
          tabIndex={0}
        >
          <GlassCard className="lesson-section">
            <h2>What to know</h2>
            {paragraphs(activeLesson.content)}
          </GlassCard>
          <GlassCard className="lesson-section">
            <h2>Worked example</h2>
            {paragraphs(activeLesson.example)}
          </GlassCard>
          <GlassCard className="lesson-section">
            <h2>Try it yourself</h2>
            <p>{activeLesson.practiceQuestion}</p>
            <TextField
              id="practice-answer"
              label="Your answer"
              placeholder="Type your answer here"
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              helperText="Type your answer first, then check it."
              disabled={practiceAnswer !== null}
            />
            {practiceAnswer !== null && <p className="lesson-practice-answer">{practiceAnswer}</p>}
            <Button
              variant="secondary"
              onClick={() => void showPracticeAnswer()}
              disabled={!answer.trim() || offline || practiceAnswer !== null}
              loading={pending === 'practice'}
              loadingLabel="Checking answer…"
            >
              Show answer
            </Button>
          </GlassCard>
        </div>
        <div className="lesson-finish">
          {finishHelper && <p aria-live="polite">{finishHelper}</p>}
          <Button
            onClick={() => void markComplete()}
            disabled={!canComplete || completed}
            loading={pending === 'complete'}
          >
            {completed ? 'Completed' : 'Mark as complete'}
          </Button>
          {completed && (
            <Link className="button button--primary" to={`/quiz/${activeLesson.topicId}`}>
              {activeLesson.hasAttempts ? 'Retake quiz' : 'Start quiz'}
            </Link>
          )}
        </div>
        <Link className="lesson-back-home" to="/home">
          Back to home
        </Link>
      </div>
      <Toast message={toast} />
    </AppShell>
  );
}
