import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
const store = vi.hoisted(() => ({
  getSession: vi.fn(),
  signOut: vi.fn(),
  from: vi.fn(),
  select: vi.fn(),
  eq: vi.fn(),
  maybeSingle: vi.fn(),
}));
vi.mock('../../src/lib/supabase', () => ({
  supabase: { auth: { getSession: store.getSession, signOut: store.signOut }, from: store.from },
}));
import { App } from '../../src/App';

it('routes authenticated learners to the AppShell and greeting-only home', async () => {
  localStorage.setItem('sb-session-started-at', String(Date.now()));
  store.getSession.mockResolvedValue({ data: { session: { user: { id: 'id' } } } });
  store.maybeSingle.mockResolvedValue({
    data: { display_name: 'Naledi', grade: 10, consent_status: 'Not needed' },
  });
  store.eq.mockReturnValue({ maybeSingle: store.maybeSingle });
  store.select.mockReturnValue({ eq: store.eq });
  store.from.mockReturnValue({ select: store.select });
  render(
    <MemoryRouter initialEntries={['/home']}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole('heading', { name: 'Hello, Naledi!' })).toBeVisible(),
  );
  expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  localStorage.clear();
});
it('sends a session older than seven days back to sign-in', async () => {
  localStorage.setItem('sb-session-started-at', String(Date.now() - 8 * 24 * 60 * 60 * 1000));
  store.getSession.mockResolvedValue({ data: { session: { user: { id: 'id' } } } });
  store.signOut.mockResolvedValue({ error: null });
  render(
    <MemoryRouter initialEntries={['/home']}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Log in' })).toBeVisible());
  expect(store.signOut).toHaveBeenCalled();
  localStorage.clear();
});
