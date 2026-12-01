import { useEffect, useState } from 'react';

type ToastProps = { message: string };

export function Toast({ message }: ToastProps) {
  const [visible, setVisible] = useState(Boolean(message));

  useEffect(() => {
    setVisible(Boolean(message));
    if (!message) return;
    const timeout = window.setTimeout(() => setVisible(false), 3000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  if (!visible || !message) return null;
  return (
    <div className="toast whitespace-nowrap" role="status" aria-live="polite">
      {message}
    </div>
  );
}
