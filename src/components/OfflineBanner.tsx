import { messages } from '../lib/messages';

export function OfflineBanner({ forceOffline = false }: { forceOffline?: boolean }) {
  if (!forceOffline && navigator.onLine) return null;
  return (
    <div className="offline-banner" role="status">
      {messages.offline}
    </div>
  );
}
