import { messages } from '../../lib/messages';
import { ShieldCheck } from 'lucide-react';
import { Button } from '../Button';
import { Modal } from './Modal';
import { tokens } from '../../theme/tokens';

type PrivacyNoticeProps = { open: boolean; onClose: () => void };

export function PrivacyNotice({ open, onClose }: PrivacyNoticeProps) {
  return (
    <Modal
      open={open}
      title={messages.privacyNotice}
      onClose={onClose}
      icon={
        <ShieldCheck
          aria-hidden="true"
          className="modal-header__icon"
          size={tokens.icon.size}
          strokeWidth={tokens.icon.stroke}
        />
      }
    >
      <div className="privacy-content">
        {messages.privacy.map(({ heading, body }, index) => (
          <section className="privacy-section" key={heading}>
            <h3>
              {index + 1}. {heading}
            </h3>
            <p>{body}</p>
          </section>
        ))}
        <Button variant="secondary" onClick={onClose}>
          {messages.close}
        </Button>
      </div>
    </Modal>
  );
}
