import { ArrowLeft } from 'lucide-react';
import { tokens } from '../../theme/tokens';
type Props = { subject: string; topicTitle: string; onBack: () => void };
export function QuizHeader({ subject, topicTitle, onBack }: Props) {
  return (
    <header className="quiz-header">
      <button className="quiz-header__back" type="button" aria-label="Leave quiz" onClick={onBack}>
        <ArrowLeft aria-hidden="true" size={tokens.icon.size} strokeWidth={tokens.icon.stroke} />
      </button>
      <p>
        {subject} ? {topicTitle}
      </p>
    </header>
  );
}
