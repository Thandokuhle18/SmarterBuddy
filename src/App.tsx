import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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

const titles: Record<string, string> = {
  '/progress': 'Progress',
  '/careers': 'Careers',
  '/topics': 'Topics',
  '/lesson': 'Lesson',
  '/quiz': 'Quiz',
  '/results': 'Results',
  '/goals': 'Goals',
};
export function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const toast = (location.state as { toast?: string } | null)?.toast;
  const offline = useOfflineStatus();
  const [learner, setLearner] = useState<{ name: string; grade: number } | null>(null);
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
        .select('display_name,grade')
        .eq('id', session.user.id)
        .maybeSingle();
      if (active && profile) setLearner({ name: profile.display_name, grade: profile.grade });
    });
    return () => {
      active = false;
    };
  }, [location.pathname, navigate]);
  if (location.pathname === '/__design')
    return import.meta.env.DEV ? <DesignPreview /> : <Welcome offline={offline} toast={toast} />;
  if (location.pathname === '/signup' || location.pathname === '/sign-up') return <SignUp />;
  if (location.pathname === '/login' || location.pathname === '/log-in') return <LogIn />;
  if (location.pathname === '/reset-password') return <ResetPassword />;
  if (location.pathname === '/privacy') return <Welcome offline={offline} toast={toast} />;
  if (location.pathname !== '/' && location.pathname !== '/welcome') {
    if (!learner) return <LogIn />;
    const screen =
      location.pathname === '/home' ? (
        <>
          <AppHeader />
          <h1>Hello, {learner.name}</h1>
        </>
      ) : (
        <>
          <AppHeader back />
          <GlassCard>
            <h1>{titles[location.pathname] ?? 'Page not found'}</h1>
          </GlassCard>
        </>
      );
    return (
      <>
        <AppShell
          greeting={learner.name}
          navItems={[
            { label: 'Home', href: '/home', icon: 'home' },
            { label: 'Progress', href: '/progress', icon: 'award' },
            { label: 'Careers', href: '/careers', icon: 'compass' },
          ]}
        >
          <OfflineBanner forceOffline={offline} />
          {screen}
        </AppShell>
      </>
    );
  }
  return <Welcome offline={offline} toast={toast} />;
}
