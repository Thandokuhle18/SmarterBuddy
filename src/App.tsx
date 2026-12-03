import { useCallback, useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Welcome } from './pages/Welcome';
import { DesignPreview } from './pages/DesignPreview';
import { SignUp } from './features/auth/SignUp';
import { LogIn } from './features/auth/LogIn';
import { ResetPassword } from './features/auth/ResetPassword';
import { AppShell } from './components/layout/AppShell';
import { GlassCard } from './components/layout/GlassCard';
import { AppHeader } from './components/AppHeader';
import { OfflineBanner } from './components/OfflineBanner';
import { supabase } from './lib/supabase';
import { isSessionExpired } from './lib/rules/session';
import { useOfflineStatus } from './lib/hooks/useOfflineStatus';
import { Dashboard } from './features/lessons/Dashboard';
import { Lesson } from './features/lessons/Lesson';
import { completeLesson, getDashboard, getLesson, submitPractice } from './features/lessons/api';
import type { DashboardData } from './features/lessons/Dashboard';
import type { LessonViewData } from './features/lessons/Lesson';

type Learner = { name: string; grade: number; consentStatus: string };

function DashboardRoute({ learner, offline }: { learner: Learner; offline: boolean }) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const load = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      setData(await getDashboard(learner.grade));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [learner.grade]);
  useEffect(() => {
    void load();
  }, [load]);
  return (
    <Dashboard
      name={learner.name}
      grade={learner.grade}
      data={data}
      loading={loading}
      error={error}
      offline={offline}
      onRetry={() => void load()}
    />
  );
}

function LessonRoute({ lessonId, offline }: { lessonId: string; offline: boolean }) {
  const [lesson, setLesson] = useState<LessonViewData | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    setLoading(true);
    setLesson(null);
    void getLesson(lessonId)
      .then((value) => {
        if (active) setLesson(value);
      })
      .catch(() => {
        if (active) setLesson(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [lessonId]);
  return (
    <Lesson
      lesson={lesson}
      loading={loading}
      offline={offline}
      onSubmitPractice={submitPractice}
      onComplete={completeLesson}
    />
  );
}
const titleForPath = (path: string) => {
  if (path === '/progress' || path === '/goals') return 'Progress and Goals';
  if (path === '/careers') return 'Career Explorer';
  if (path.startsWith('/career/')) return 'Career Details';
  if (path.startsWith('/quiz/')) return 'Quiz';
  if (path.startsWith('/results/')) return 'Quiz Results';
  if (path.startsWith('/lesson/')) return 'Lesson';
  return '';
};

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = (location.state as { toast?: string } | null)?.toast;
  const offline = useOfflineStatus();
  const [learner, setLearner] = useState<Learner | null>(null);
  useEffect(() => {
    let active = true;
    void supabase.auth.getSession().then(async ({ data }) => {
      const session = data.session;
      if (!session) {
        setLearner(null);
        return;
      }
      const sessionStartedAt = localStorage.getItem('sb-session-started-at');
      if (sessionStartedAt && isSessionExpired(Number(sessionStartedAt))) {
        await supabase.auth.signOut();
        localStorage.removeItem('sb-session-started-at');
        if (active) {
          setLearner(null);
          navigate('/login', {
            state: { banner: 'Your session has expired. Please sign in again.' },
          });
        }
        return;
      }
      const { data: profile } = await supabase
        .from('learners')
        .select('display_name,grade,consent_status')
        .eq('id', session.user.id)
        .maybeSingle();
      if (active && profile) {
        setLearner({
          name: profile.display_name,
          grade: profile.grade,
          consentStatus: profile.consent_status,
        });
      }
    });
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);

  if (location.pathname === '/__design') {
    return import.meta.env.DEV ? <DesignPreview /> : <Welcome offline={offline} toast={toast} />;
  }
  const authPath = ['/signup', '/sign-up', '/login', '/log-in', '/reset-password'].includes(
    location.pathname,
  );
  if (learner && (authPath || location.pathname === '/' || location.pathname === '/welcome')) {
    return <Navigate to="/home" replace />;
  }
  if (location.pathname === '/signup' || location.pathname === '/sign-up') return <SignUp />;
  if (location.pathname === '/login' || location.pathname === '/log-in') return <LogIn />;
  if (location.pathname === '/reset-password') return <ResetPassword />;
  if (location.pathname === '/privacy') return <Welcome offline={offline} toast={toast} />;

  if (location.pathname !== '/' && location.pathname !== '/welcome') {
    if (!learner) return <Welcome offline={offline} toast={toast} />;
    if (
      location.pathname !== '/home' &&
      learner.consentStatus !== 'Approved' &&
      learner.consentStatus !== 'Not needed'
    ) {
      return <Navigate to="/home" replace />;
    }
    const title = titleForPath(location.pathname);
    if (location.pathname !== '/home' && !title) return <Navigate to="/" replace />;
    if (location.pathname === '/home')
      return <DashboardRoute learner={learner} offline={offline} />;
    if (location.pathname.startsWith('/lesson/')) {
      const lessonId = decodeURIComponent(location.pathname.slice('/lesson/'.length));
      return <LessonRoute lessonId={lessonId} offline={offline} />;
    }
    const screen = (
      <>
        <AppHeader back />
        <GlassCard>
          <h1>{title}</h1>
        </GlassCard>
      </>
    );
    return (
      <AppShell
        greeting={`Hello, ${learner.name}!`}
        navItems={[
          { label: 'Home', href: '/home', icon: 'home' },
          { label: 'Progress', href: '/progress', icon: 'award' },
          { label: 'Careers', href: '/careers', icon: 'compass' },
        ]}
      >
        <OfflineBanner forceOffline={offline} />
        {screen}
      </AppShell>
    );
  }
  if (learner) return <Navigate to="/home" replace />;
  return <Welcome offline={offline} toast={toast} />;
}
