import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './Button';
import { Modal } from './modals/Modal';
import { deleteAccount, signOut, updateGrade } from '../features/auth/api';
import { messages } from '../lib/messages';

type Props = {
  name: string;
  email: string;
  grade: number;
  onClose: () => void;
  onGradeChange?: (grade: number) => void;
};
export function AccountMenu({ name, email, grade, onClose, onGradeChange }: Props) {
  const navigate = useNavigate();
  const [nextGrade, setNextGrade] = useState(grade);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [confirm, setConfirm] = useState(false);
  const offline = !navigator.onLine;
  const logout = async () => {
    await signOut();
    navigate('/');
  };
  const remove = async () => {
    if (offline) return;
    setBusy(true);
    setError('');
    try {
      await deleteAccount();
      navigate('/', { state: { toast: messages.deletedToast } });
    } catch {
      setError('We could not delete your account. Try again.');
    } finally {
      setBusy(false);
    }
  };
  const save = async () => {
    if (offline) return;
    setBusy(true);
    try {
      await updateGrade(nextGrade);
      onGradeChange?.(nextGrade);
      setError('');
      setSuccess('Grade updated.');
    } catch {
      setError('We could not save your changes. Check your connection and try again.');
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <aside className="account-menu" aria-label="Account menu">
        <button aria-label="Close" onClick={onClose}>
          ×
        </button>
        <p>{name}</p>
        <p>{email}</p>
        <label htmlFor="account-grade">Grade</label>
        <select
          id="account-grade"
          value={nextGrade}
          onChange={(event) => setNextGrade(Number(event.target.value))}
        >
          {[8, 9, 10, 11, 12].map((g) => (
            <option key={g} value={g}>
              Grade {g}
            </option>
          ))}
        </select>
        <Button
          disabled={nextGrade === grade || offline || busy}
          loading={busy}
          loadingLabel="Saving…"
          onClick={save}
        >
          Save grade
        </Button>
        <p role="status">{success}</p>
        {error && <p role="alert">{error}</p>}
        <a href="/privacy">Privacy Notice</a>
        <button onClick={logout}>Log out</button>
        <button className="danger-link" onClick={() => setConfirm(true)}>
          Delete account
        </button>
      </aside>
      <Modal open={confirm} onClose={() => setConfirm(false)} title="Delete your account?">
        <p>
          Your profile, guardian consent record, quiz results, lesson progress and goals will be
          deleted immediately and permanently. This cannot be undone.
        </p>
        {error && <p role="alert">{error}</p>}
        <Button variant="secondary" onClick={() => setConfirm(false)}>
          Keep account
        </Button>
        <Button
          variant="danger"
          loading={busy}
          loadingLabel="Deleting…"
          disabled={offline}
          onClick={remove}
        >
          Delete account
        </Button>
      </Modal>
    </>
  );
}
