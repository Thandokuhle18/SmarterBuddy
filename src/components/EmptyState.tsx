import type { ReactNode } from 'react';
import { BookOpenText } from 'lucide-react';
import { Button } from './Button';

type EmptyStateProps = {
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  illustration?: ReactNode;
};

export function EmptyState({ message, actionLabel, onAction, illustration }: EmptyStateProps) {
  return (
    <div className="empty-state">
      <div className="empty-state__illustration" role="img" aria-label="Learning materials">
        {illustration ?? <BookOpenText aria-hidden="true" size={32} strokeWidth={1.5} />}
      </div>
      <p>{message}</p>
      {actionLabel && onAction && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
