import { useState } from 'react';
import { UserRound, ArrowLeft } from 'lucide-react';
import { tokens } from '../theme/tokens';
import { AccountMenu } from './AccountMenu';
export function AppHeader({ back = false, onBack }: { back?: boolean; onBack?: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header className="app-header">
        {back ? (
          <button aria-label="Back" onClick={onBack ?? (() => history.back())}>
            <ArrowLeft />
          </button>
        ) : (
          <strong>Smarter Buddy</strong>
        )}
        <button aria-label="Account menu" onClick={() => setOpen(true)}>
          <UserRound size={tokens.icon.size} />
        </button>
      </header>
      {open && <AccountMenu name="Learner" email="" grade={8} onClose={() => setOpen(false)} />}
    </>
  );
}
