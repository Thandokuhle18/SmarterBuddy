import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
const consentApi = vi.hoisted(() => ({ send: vi.fn().mockResolvedValue(undefined) }));
const progressApi = vi.hoisted(() => ({
  get: vi.fn().mockResolvedValue({ results: [], lessons: [], goals: [], topics: [] }),
  create: vi.fn().mockResolvedValue(undefined),
  cancel: vi.fn().mockResolvedValue(undefined),
}));
const careerApi = vi.hoisted(() => ({
  list: vi.fn().mockResolvedValue([
    {
      id: 'career-1',
      title: 'Software Developer',
      field: 'Technology',
      description: 'Designs and builds software applications.',
      lastVerifiedAt: '2026-10-20',
    },
  ]),
  one: vi.fn().mockResolvedValue({
    id: 'career-1',
    title: 'Software Developer',
    field: 'Technology',
    description: 'Designs and builds software applications.',
    responsibilities: 'Builds software.',
    relevantSubjects: 'Mathematics',
    qualifications: 'A degree.',
    alternativeRoutes: null,
    sourceUrl: 'https://example.org',
    lastVerifiedAt: '2026-10-20',
  }),
}));
const store = vi.hoisted(() => ({
  getSession: vi.fn(),
  signOut: vi.fn(),
  from: vi.fn(),
  select: vi.fn(),
  eq: vi.fn(),
  maybeSingle: vi.fn(),
}));
vi.mock('../../src/features/consent/api', () => ({ sendConsentRequest: consentApi.send }));
vi.mock('../../src/lib/supabase', () => ({
  supabase: { auth: { getSession: store.getSession, signOut: store.signOut }, from: store.from },
}));
vi.mock('../../src/features/lessons/api', () => ({
  getDashboard: vi.fn().mockResolvedValue({ topics: [], goals: [], upNext: null }),
  getLesson: vi.fn(),
  submitPractice: vi.fn(),
  completeLesson: vi.fn(),
}));
vi.mock('../../src/features/progress/api', () => ({
  getProgress: progressApi.get,
  createGoal: progressApi.create,
  cancelGoal: progressApi.cancel,
}));
vi.mock('../../src/features/careers/api', () => ({
  getCareers: careerApi.list,
  getCareer: careerApi.one,
}));
import { App } from '../../src/App';

const routeTitles = [
  ['/progress', 'Your progress'],
  ['/goals', 'Your progress'],
  ['/careers', 'Explore careers'],
  ['/career/career-1', 'Software Developer'],
] as const;

it.each(routeTitles)('routes authenticated learners to %s', async (path, title) => {
  localStorage.setItem('sb-session-started-at', String(Date.now()));
  store.getSession.mockResolvedValue({ data: { session: { user: { id: 'id' } } } });
  store.maybeSingle.mockResolvedValue({
    data: { display_name: 'Naledi', grade: 10, consent_status: 'Not needed' },
  });
  store.eq.mockReturnValue({ maybeSingle: store.maybeSingle });
  store.select.mockReturnValue({ eq: store.eq });
  store.from.mockReturnValue({ select: store.select });
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
  await waitFor(() => expect(screen.getByRole('heading', { name: title })).toBeVisible());
  localStorage.clear();
});

it('carries a selected career into the prefilled goal form', async () => {
  progressApi.get.mockResolvedValue({
    results: [],
    lessons: [],
    goals: [],
    topics: [{ id: 'topic-1', title: 'Algebra', latestScore: 70 }],
  });
  authenticatedLearner('/careers');
  fireEvent.click(await screen.findByRole('link', { name: 'Learn more about Software Developer' }));
  expect(await screen.findByRole('heading', { name: 'Software Developer' })).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Create goal' }));
  expect(await screen.findByLabelText('Goal title')).toHaveValue('Prepare for Software Developer');
  fireEvent.change(screen.getByLabelText('Topic'), { target: { value: 'topic-1' } });
  fireEvent.change(screen.getByLabelText('Target score'), { target: { value: '90' } });
  fireEvent.change(screen.getByLabelText('Target date'), { target: { value: '2027-01-03' } });
  fireEvent.click(screen.getByRole('button', { name: 'Save goal' }));
  await screen.findByText('Your goal has been saved.');
  expect(progressApi.create).toHaveBeenCalledWith({
    title: 'Prepare for Software Developer',
    topicId: 'topic-1',
    targetScore: 90,
    targetDate: '2027-01-03',
    careerId: 'career-1',
  });
});

it('routes authenticated learners to the AppShell and Phase 5 dashboard', async () => {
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
  expect(await screen.findByRole('heading', { name: 'Your topics' })).toBeVisible();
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

function authenticatedLearner(
  path: string,
  consentStatus = 'Not needed',
  guardian = { guardian_name: 'Guardian', guardian_email: 'guardian@example.com' },
) {
  vi.clearAllMocks();
  localStorage.setItem('sb-session-started-at', String(Date.now()));
  store.getSession.mockResolvedValue({
    data: { session: { user: { id: 'id', email: 'naledi@example.com' } } },
  });
  store.select.mockImplementation((columns: string) => ({
    eq: () =>
      columns === 'display_name,grade,consent_status'
        ? {
            maybeSingle: async () => ({
              data: { display_name: 'Naledi', grade: 10, consent_status: consentStatus },
            }),
          }
        : { order: () => ({ limit: () => ({ maybeSingle: async () => ({ data: guardian }) }) }) },
  }));
  store.from.mockReturnValue({ select: store.select });
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );
}

it('keeps a pending learner on the consent waiting state and opens guardian details', async () => {
  store.maybeSingle.mockResolvedValueOnce({
    data: { guardian_name: 'Guardian', guardian_email: 'guardian@example.com' },
  });
  authenticatedLearner('/home', 'Pending');
  expect(await screen.findByRole('heading', { name: 'Waiting for your guardian' })).toBeVisible();
  expect(screen.queryByRole('navigation', { name: 'Main navigation' })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Resend email' }));
  expect(await screen.findByText('Consent email sent.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Change guardian details' }));
  expect(await screen.findByRole('dialog')).toBeVisible();
  fireEvent.change(screen.getByRole('textbox', { name: /email/i }), {
    target: { value: 'new.guardian@example.com' },
  });
  fireEvent.click(screen.getByRole('button', { name: 'Send request' }));
  expect(await screen.findByText('Consent request sent.')).toBeVisible();
  expect(consentApi.send).toHaveBeenCalledWith('Guardian', 'new.guardian@example.com');
  localStorage.clear();
});

it('loads a lesson route with learner context and shows offline feedback', async () => {
  const { getLesson } = await import('../../src/features/lessons/api');
  vi.mocked(getLesson).mockResolvedValue({
    id: 'l1',
    topicId: 't1',
    subject: 'Maths',
    topicTitle: 'Algebra',
    title: 'Equations',
    content: 'Read this carefully.',
    example: '2 + 2',
    practiceQuestion: 'What is 2 + 2?',
    startedAt: new Date(Date.now() - 120000).toISOString(),
    minStudySeconds: 1,
    completed: false,
    hasAttempts: false,
  });
  authenticatedLearner('/lesson/l1');
  expect(await screen.findByRole('heading', { name: 'Equations' })).toBeVisible();
  expect(getLesson).toHaveBeenCalledWith('l1');
  act(() => window.dispatchEvent(new Event('offline')));
  expect(screen.getByText('You are offline. Check your connection and try again.')).toBeVisible();
  localStorage.clear();
});

it('renders not found navigation for authenticated unknown routes', async () => {
  authenticatedLearner('/not-a-route');
  await waitFor(() => expect(screen.getByRole('link', { name: /create account/i })).toBeVisible());
  localStorage.clear();
});

it('returns signed-out visitors to Welcome and sends pending protected routes to waiting', async () => {
  vi.clearAllMocks();
  store.getSession.mockResolvedValue({ data: { session: null } });
  const signedOut = render(
    <MemoryRouter initialEntries={['/careers']}>
      <App />
    </MemoryRouter>,
  );
  expect(await screen.findByRole('link', { name: /create account/i })).toBeVisible();
  signedOut.unmount();
  authenticatedLearner('/careers', 'Pending');
  expect(await screen.findByRole('heading', { name: 'Waiting for your guardian' })).toBeVisible();
  localStorage.clear();
});

it('renders the unavailable lesson state when lesson loading fails', async () => {
  const { getLesson } = await import('../../src/features/lessons/api');
  vi.mocked(getLesson).mockRejectedValue(new Error('not published'));
  authenticatedLearner('/lesson/hidden');
  expect(await screen.findByText('This lesson is not available.')).toBeVisible();
  localStorage.clear();
});

it('shows dashboard load errors and retries through the route callback', async () => {
  const { getDashboard } = await import('../../src/features/lessons/api');
  vi.mocked(getDashboard)
    .mockRejectedValueOnce(new Error('offline'))
    .mockResolvedValueOnce({ topics: [], goals: [], upNext: null });
  authenticatedLearner('/home');
  expect(await screen.findByText('We could not load your dashboard. Try again.')).toBeVisible();
  fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByRole('heading', { name: 'Your topics' })).toBeVisible();
});
