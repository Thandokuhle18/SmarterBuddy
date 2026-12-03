import { Button } from '../../components/Button';
import { GlassCard } from '../../components/layout/GlassCard';
type Props = { open: boolean; onStay: () => void; onLeave: () => void };
export function LeaveQuiz({ open, onStay, onLeave }: Props) {
  if (!open) return null;
  return (
    <div className="quiz-modal-backdrop">
      <GlassCard
        className="quiz-leave-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="leave-quiz-title"
      >
        <h2 id="leave-quiz-title">Leave this quiz? Your answers will not be saved.</h2>
        <Button onClick={onStay}>Stay</Button>
        <Button variant="secondary" onClick={onLeave}>
          Leave
        </Button>
      </GlassCard>
    </div>
  );
}
