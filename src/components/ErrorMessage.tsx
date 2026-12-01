import { Button } from './Button';
import { messages } from '../lib/messages';

type ErrorMessageProps = { message?: string; onRetry?: () => void };

export function ErrorMessage({ message = messages.genericError, onRetry }: ErrorMessageProps) {
  return (
    <div className="error-message" role="alert">
      <p>{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          {messages.tryAgain}
        </Button>
      )}
    </div>
  );
}
