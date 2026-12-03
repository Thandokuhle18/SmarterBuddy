import { fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { expect, it } from 'vitest';
import { Modal } from '../../src/components/modals/Modal';

it('T-C-10 opens, closes on Escape, traps focus, and returns focus to its opener', () => {
  function Fixture() {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen(true)}>Open</button>
        <Modal open={open} title="Privacy Notice" onClose={() => setOpen(false)}>
          <button>Close</button>
          <button>Last action</button>
        </Modal>
      </>
    );
  }
  render(<Fixture />);
  const opener = screen.getByRole('button', { name: 'Open' });
  opener.focus();
  fireEvent.click(opener);
  expect(screen.getByRole('dialog', { name: 'Privacy Notice' })).toBeVisible();
  const close = screen.getByRole('button', { name: 'Close Privacy Notice' });
  close.focus();
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab', shiftKey: true });
  expect(screen.getByRole('button', { name: 'Last action' })).toHaveFocus();
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Tab' });
  expect(close).toHaveFocus();
  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(opener).toHaveFocus();
});
