import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Welcome } from './pages/Welcome';

export function App() {
  const location = useLocation();
  const toast = (location.state as { toast?: string } | null)?.toast;
  const [offline, setOffline] = useState(() => !navigator.onLine);

  useEffect(() => {
    const goOffline = () => setOffline(true);
    const goOnline = () => setOffline(false);
    window.addEventListener('offline', goOffline);
    window.addEventListener('online', goOnline);
    return () => {
      window.removeEventListener('offline', goOffline);
      window.removeEventListener('online', goOnline);
    };
  }, []);

  return <Welcome offline={offline} toast={toast} />;
}
