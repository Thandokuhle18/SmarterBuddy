import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
const mock = vi.hoisted(() => ({
  getSession: vi.fn(),
  from: vi.fn(),
  select: vi.fn(),
  eq: vi.fn(),
  maybeSingle: vi.fn(),
  signOut: vi.fn(),
}));
vi.mock('../../src/lib/supabase', () => ({
  supabase: { auth: { getSession: mock.getSession, signOut: mock.signOut }, from: mock.from },
}));
vi.mock('../../src/features/lessons/api', () => ({
  getDashboard: vi.fn().mockResolvedValue({ topics: [], goals: [], upNext: null }),
  getLesson: vi.fn(),
  submitPractice: vi.fn(),
  completeLesson: vi.fn(),
}));
import { App } from '../../src/App';

function profile(consentStatus: string) {
  localStorage.setItem('sb-session-started-at', String(Date.now()));
  mock.getSession.mockResolvedValue({ data: { session: { user: { id: 'learner' } } } });
  mock.maybeSingle.mockResolvedValue({
    data: { display_name: 'Naledi', grade: 10, consent_status: consentStatus },
  });
  mock.eq.mockReturnValue({ maybeSingle: mock.maybeSingle });
  mock.select.mockReturnValue({ eq: mock.eq });
  mock.from.mockReturnValue({ select: mock.select });
}
it('T-NAV-1 sends logged-out app routes to the Welcome screen', async () => {
  mock.getSession.mockResolvedValue({ data: { session: null } });
  render(
    <MemoryRouter initialEntries={['/home']}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole('heading', { name: 'Learn smarter. Grow further.' })).toBeVisible(),
  );
});
it('T-NAV-1 sends logged-in learners from public auth screens to S6', async () => {
  profile('Not needed');
  render(
    <MemoryRouter initialEntries={['/login']}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole('heading', { name: 'Hello, Naledi!' })).toBeVisible(),
  );
});
it('T-NAV-1 redirects a learner without consent from app screens to S6', async () => {
  profile('Pending');
  render(
    <MemoryRouter initialEntries={['/quiz/topic-id']}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() =>
    expect(screen.getByRole('heading', { name: 'Hello, Naledi!' })).toBeVisible(),
  );
});
