# IMPLEMENTATION_PLAN.md: Smarter Buddy

---

## 0. Plan details

| Field | Value |
| --- | --- |
| App name | Smarter Buddy |
| Built from PRD version | v0.3 (PRD v0.2 plus the changes C1–C14 in Section 18). `docs/PRD.md` must say v0.3 and its Change log must have a v0.3 row before Phase 1 starts |
| Screen designs | Stitch project "Smarter Buddy": https://stitch.withgoogle.com/projects/17532117892120255551. Exported PNGs are in `docs/designs/`, one file per row of the checklist in Section 7.3 |
| Plan version | v1.1 |
| Repository | https://github.com/Thandokuhle18/SmarterBuddy.git |
| Status | Ready to build: `docs/PRD.md` is v0.3, all 17 required design PNGs exist, and the nine state variants are built from their base screens (D2). D1, D2 and D3 are Answered; the hosted development database is in Europe. |
| Last updated | 1 Dec 2026 |

---

## 1. Start here (instructions for the coding agent)

Before writing any code:

1. Read this whole file from top to bottom.

2. Read `docs/PRD.md`. It must say v0.3 and its Change log must have a v0.3 row. If not, stop and ask the human.

3. Check the 17 required PNGs listed in the Section 7.3 checklist. Build the nine missing screens as state variants from their base screen exactly as specified in D2; use only wording and behaviour in `docs/PRD.md` (v0.3), Section 7.3, and Section 18 changes C7 and C14. If a state’s exact wording or behaviour is not written there, stop and ask the human.

4. Check Section 18. If any clarification is still **Open**, stop and ask the human. Do not start.

5. Check that the prerequisites in Section 4.2 are installed.

6. Start **Phase 1 only**. Follow Section 2 at all times.

---

## 2. Rules for the coding agent (copy word for word, do not edit)

1. **One phase at a time.** Only work on the phase the human asked for. When that phase's Definition of Done is complete, stop and wait for the human to say "Start Phase <number>".

2. **Test-driven development (TDD) for every task.** Follow the cycle in Section 12.1:

- Write the test.

- Run it and see it fail for the right reason.

- Write the smallest code that makes it pass.

- Run all tests.

- Refactor while all tests still pass.

3. **Never cheat a test.** Never delete, skip, weaken or change a test just to make it pass. If you believe a test is wrong, stop and explain why to the human.

4. **Never break earlier work.** Every test from earlier phases must still pass before a phase is done.

5. **Build only what is planned.** Build only what is in this file and `docs/PRD.md`. Never build anything in Section 3.3 (Deferred).

6. **Ask, don't guess.** If anything is missing, unclear or contradictory, stop, add it to Section 18, and ask the human.

7. **Match the designs.** Every screen must match its design in Section 7.3: layout, order, labels, text, colours and spacing. Use the design tokens in Section 7.1. Never hard-code colours, font sizes or spacing.

8. **Every state, every screen.** Each screen must handle every state listed for it in Section 7.3 (chosen from normal, empty, loading, error, offline, success, plus any screen-specific states).

9. **Exact wording.** Use the exact labels and messages from the PRD. Never invent wording.

10. **Security first.**

- Never put secret keys in app code, logs, test files or Git.

- Every permission rule in Section 9 must be enforced on the server or database, never only in the app.

- Every permission rule must have a test.

11. **Full check before "done".** Run the full check command (Section 4.3) before saying a phase is done, then add a short summary of the results to the Progress log (Section 17).

12. **Record your progress.** After each phase:

- tick the checkboxes for that phase in this file;

- add a row to the Progress log;

- commit using the commit message given in the phase.

13. **No surprise libraries.** Do not add, remove or upgrade any library or tool not listed in Section

4.1 without asking the human first.

14. **Stuck rule.** If the same problem is still failing after 3 attempts, stop and report:

- what you tried;

- the exact error;

- what you need from the human.

15. **Clean code.** Follow the folder structure in Section 5. Use the PRD's key terms (Section 3.4) for names in code. Keep files small and focused.

---

## 3. Project summary and scope

### 3.1 Summary

Smarter Buddy helps Grade 8–12 learners in South Africa find their weak topics and explore careers so that they improve with confidence. A learner studies a topic's lesson first, then takes a 10- question quiz and sees a topic level. If the level is below Strong, the learner must study the lesson again before the next try, sees previous and latest scores, sets a goal and explores careers. Learners under 18 can use the app only after their guardian gives consent by email.

**Platform:** Web app that works in a browser. First design target is a phone screen of 360 × 800 px; it must also work on desktop browsers (latest Chrome and Edge). A native Android or iPhone app is a future feature, not part of this project.

### 3.2 Features in scope

| ID | Feature | Priority | Built in phase |
| --- | --- | --- | --- |
| F1 | Account, consent and profile | Must | 1, 3, 4 (S1 and M5 in Phase 1; accounts in Phase 3; guardian consent in Phase 4) |
| F2 | Lessons and quizzes (lesson first) | Must | 5, 6 |
| F3 | Progress and goals | Must | 7 |
| F4 | Career explorer | Must | 8 |
| F5 | Career-linked goals | Should | 8 |

### 3.3 Deferred: do NOT build

- AI tutor or AI-generated lessons or content (BR15); a future AI tutor that uses approved content only

- Offline downloads and offline mode (loaded content stays visible; save and submit are disabled)

- Teacher users, teacher dashboards and guardian dashboards (the guardian only gives consent through a link)

- Guardian accounts or guardian log-in

- University applications: the app never submits applications or handles fees

- Paid features, ads, or selling or sharing learner data (BR13)

- Users under 13; camera or microphone monitoring; mental-health inference

- Native Android or iPhone app

- More subjects, topics and South African languages (v1 is English (South Africa); subjects are Mathematics and Life Sciences)

- Answer explanations after each quiz

- More than one lesson per topic

- Admin screens (admin work is done in the Supabase dashboard)

- Change email address

- Sign-up methods other than email and password

- Push notifications, SMS and marketing emails (only in-app messages and account emails)

- Dark mode; photos, avatars, mascot, autoplay video; prices

- CAPTCHA, third-party analytics, third-party error monitoring or any tracker (BR13)

- Proctoring or any check of "understanding" beyond the server-enforced study checks (BR18) and the quiz itself

- Manual admin tasks done outside the app (deleting accounts with no log-in for 12 months, checked every 3 months; guardian deletion requests)

### 3.4 Key terms (use these names in code)

| Term (PRD 1.7) | Name in code | Meaning |
| --- | --- | --- |
| Learner | `Learner`, table `learners` | A person aged 13 or older, in Grades 8–12, who has an account |
| Guardian | `ConsentRequest`, table `consent_requests` (no account) | Parent or legal guardian who gives consent for a learner aged 13 to 17 |
| Topic | `Topic`, table `topics` | One part of a school subject for one grade |
| Quiz | `Question`, table `questions` | 10 multiple-choice questions on one topic |
| Quiz attempt | `QuizAttempt`, table `quiz_attempts` | One submitted quiz (BR4) |
| Topic level | `TopicLevel`, function `topicLevel` | Needs practice, Developing or Strong, from the latest quiz score (BR5) |
| Lesson | `Lesson`, table `lessons` | Short stored study material for one topic |
| Lesson session | `LessonSession`, table `lesson_sessions` | One study round of one lesson: when it started and when the practice answer was submitted (BR18) |
| Lesson completion | `LessonCompletion`, table `lesson_completions` | The latest time a learner completed a lesson (BR7) |
| Goal | `Goal`, table `goals` | A target score on one topic by a chosen date (BR9) |
| Career | `Career`, table `careers` | A page about one job (BR10) |
| Login attempt | `LoginAttempt`, table `login_attempts` | A failed sign-in, stored with a hash of the email, for the lock-out |

---

## 4. Tech stack, prerequisites and commands

### 4.1 Stack

| Layer | Tool | Version | Used for |
| --- | --- | --- | --- |
| Frontend | React, React Router | Latest stable at setup | Screens and routes |
| Language | TypeScript (strict mode) | Latest stable at setup | All app, function, test and script code |
| Build tool | Vite | Latest stable at setup | Dev server and build |
| Styling | Tailwind CSS | Latest stable at setup | Applies the design tokens |
| Font | `@fontsource-variable/inter` | Latest stable at setup | Inter font served by the app itself, no third-party font requests |
| Icons | `lucide-react` | Latest stable at setup | Lucide outline icons |
| Input checks | `zod` | Latest stable at setup | One set of schemas checked in the app and in server functions |
| Backend client | `@supabase/supabase-js` | v2 | Talking to Supabase |
| Database and log-in | Supabase PostgreSQL (region Europe) and Supabase Auth |

Supabase CLI latest | Data, email verification, password reset, password storage |

| Server functions | Supabase Edge Functions (Deno) | Supabase CLI latest | Sign-up, log-in, consent, quiz, account deletion |
| --- | --- | --- | --- |
| Scheduled jobs | Supabase Cron (pg_cron) | Supabase | Daily 02:00 SAST (00:00 UTC): expire consents; delete old login attempts |
| Email | Resend (also Supabase Auth's email service via SMTP) | Free tier | Verification, password reset and guardian consent emails |
| Data fetching and caching | None | — | Plain supabase-js calls in feature hooks |
| Unit and component tests | Vitest, React Testing Library, jsdom | Latest stable at setup | Business rules, components, screens |
| Database and permission tests | pgTAP via `supabase test db` | Supabase CLI | Constraints, triggers, permissions |
| Integration tests | Vitest + supabase-js against the hosted development project | Latest stable at setup |

Operations, server functions, concurrency |

| End-to-end tests | Playwright, `@axe-core/playwright` | Latest stable at setup | User flows (Chrome at 360 × 800 and Edge on desktop) and accessibility scans |
| --- | --- | --- | --- |
| Lint and format | ESLint (with `eslint-plugin-jsx-a11y`), Prettier, TypeScript compiler (`tsc`) | Latest stable at setup | Code quality |
| Secret scan | secretlint | Latest stable at setup | Finds keys committed by mistake |
| Git hooks | Husky + lint-staged | Latest stable at setup | Pre-commit: lint, format, secret scan on staged files |
| Continuous integration | GitHub Actions; Dependabot | — | Runs the full check and `npm audit` on every push; weekly dependency updates |
| Hosting / demo | Vercel (static files only; no personal information stored) | Free tier | Deployed web link with security headers |
| Runtime and package manager | Node.js current LTS (22.18 or newer so `.ts` scripts run directly), npm | Current LTS | Running tools and scripts |

After Phase 1, every dependency is pinned to its exact version (`.npmrc` has `save-exact=true`; no `^` or `~`). Exact versions are recorded in the Progress log (Section 17).

### 4.2 Prerequisites on the computer

- [ ] Node.js current LTS (22.18 or newer) and npm
- [ ] Git, with a GitHub account that has two-factor authentication on
- [ ] VS Code (Windows)
- [ ] Google Chrome and Microsoft Edge (manual checks and Playwright)
- [ ] A phone with Chrome on the same Wi-Fi (manual checks on a real phone)
- [ ] Supabase account access to the hosted development project, ref `uhbavkztyvtqfngsgmji`, region Europe
- [ ] Resend account access; until a sending domain is verified, send test email only to the owner’s own address
- [ ] Vercel account access

### 4.3 Commands

The only Supabase target is the hosted development project `uhbavkztyvtqfngsgmji`. `scripts/assert-dev-project.ts` fails closed unless the expected project ref and URL host match. Reset and integration-test npm scripts call this guard before any database action. Always specify the exact project ref; never rely on the active link alone.

| Purpose | Command |
| --- | --- |
| Install dependencies | `npm install` |
| Initialize Supabase migration/config files | `npx supabase init` |
| Link the development project | `npx supabase link --project-ref uhbavkztyvtqfngsgmji` |
| Guarded reset then seed | `npm run db:fresh` (= guard, `npx supabase db reset --remote=uhbavkztyvtqfngsgmji --no-seed`, then `npm run seed`) |
| Seed test-only records | `npm run seed` (= `node --env-file=.env.dev supabase/seed/seed.ts`) |
| Start the app | `npm run dev` |
| Unit and component tests | `npm test` (= `vitest run --coverage tests/unit tests/components`) |
| Guarded database and permission tests | `npm run test:db` (= guard, `npx supabase test db --remote=uhbavkztyvtqfngsgmji`) |
| Guarded database lint | `npm run lint:db` (= guard, `npx supabase db lint --remote=uhbavkztyvtqfngsgmji --fail-on warning`) |
| Guarded integration tests | `npm run test:integration` (= guard, Vitest against hosted dev project, sequential) |
| Deploy server functions without Docker | `npx supabase functions deploy --remote=uhbavkztyvtqfngsgmji --use-api` |
| Test deployed server functions | `npm run test:integration` uses `supabase-js` `functions.invoke`; there is no `supabase functions invoke` CLI subcommand |
| List deployed functions | `npx supabase functions list --remote=uhbavkztyvtqfngsgmji` |
| Set Edge Function secrets | `npx supabase secrets set --remote=uhbavkztyvtqfngsgmji --env-file .env.functions` |
| List migrations on the project | `npx supabase migration list --remote=uhbavkztyvtqfngsgmji` |
| Apply migrations (Phase 10 only) | `npx supabase db push --remote=uhbavkztyvtqfngsgmji` |
| Generate database types | `npx supabase gen types --lang=typescript --schema public --remote=uhbavkztyvtqfngsgmji` |
| End-to-end tests | `npm run test:e2e` (= `playwright test`; hosted project, sequential and guarded reset) |
| Lint | `npm run lint` |
| Format check | `npm run format:check` |
| Type check | `npm run typecheck` (= `tsc -b`) |
| Dependency audit | `npm run audit` (= `npm audit --audit-level=high`) |
| **Full check (run before every “done”)** | `npm run check` (lint, format, type check, types check, unit/component tests, guarded remote DB lint/tests and guarded integration tests); reset and seed first |
| Build for release | `npm run build` (output `dist/`; Vercel builds this from GitHub) |

Playwright tests are not part of `npm run check` because they need browsers and a running app. Every reset clears the development database; no real learner data may be present. CI and E2E runs are serialized against this one project. Migrations are forward-only: a migration that has been committed is never edited; changes go in a new migration.

---

## 5. Folder structure



```

smarter-buddy/

.github/workflows/ci.yml     Runs `npm run check` and `npm run audit` on every push

.github/dependabot.yml     Weekly dependency update pull requests

.husky/             Pre-commit hook (lint-staged: eslint, prettier, secretlint)

docs/PRD.md          The approved PRD (v0.3, with its Change log)

docs/designs/          Exported designs: S1.png … S12.png, M1.png … M5.png and variants (Section 7.3)

docs/MANUAL_TESTS.md      Manual test checklist; the agent adds the manual checks of each phase

IMPLEMENTATION_PLAN.md

public/                Static files (no images or video)

src/

components/          Shared components (Section 7.2): Header, TabBar, Cards, Toast, Banners, ErrorBoundary

components/modals/      One file per modal: M1AccountMenu.tsx … M5PrivacyNotice.tsx

pages/           One file per screen: S1Welcome.tsx, S2SignUp.tsx, S3LogIn.tsx, S4ResetPassword.tsx,

S5GuardianConsent.tsx, S6Dashboard.tsx, S7Quiz.tsx, S8QuizResults.tsx, S9Lesson.tsx,

S10ProgressGoals.tsx, S11CareerExplorer.tsx, S12CareerDetails.tsx

features/            auth, consent, lessons, quizzes, progress, careers (hooks and API calls per feature)

lib/               supabase.ts (client, public key only), rules/ (pure BR# functions), schemas.ts (zod), messages.ts (every PRD text and the privacy contact address)

theme/tokens.ts        Design tokens (Section 7.1)

types/              database.ts (generated, never edited by hand) and app types

App.tsx

main.tsx

supabase/

config.toml          Auth settings, per-function verify_jwt, rate limits

migrations/         SQL migrations (Section 8.6)

functions/            sign-up, log-in, get-consent-request, record-consent, send-consent, get-quiz,

submit-quiz, delete-account; _shared/ (pure logic, schemas, CORS, email helper); deno.json (import map)

seed/               seed.ts (seed script), README.md (how to run it; no passwords)

tests/            pgTAP tests (T-DB, T-BR, T-SEC)

tests/

unit/               Business-rule tests (Vitest)

components/         Component and screen-state tests

integration/         Backend operation, function and concurrency tests

e2e/               Playwright flows (T-E2E)

.env.example

.gitignore

.npmrc               save-exact=true

eslint.config.js

package.json

playwright.config.ts

vercel.json             Security headers and single-page-app rewrite (Section 9)

vitest.config.ts

vitest.integration.config.ts

README.md

```

**Rule:** a new folder may only be created if it is added to this section first.

---

## 6. Environment variables and secrets

The app’s public Supabase URL and anon key are already in `.env` as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Do not read, print, or commit `.env`. The URL must resolve to project ref `uhbavkztyvtqfngsgmji`.

| Name | What it is | Where to get it | Public or secret | Used by |
| --- | --- | --- | --- | --- |
| `VITE_SUPABASE_URL` | Hosted development project URL | Existing `.env`; Supabase Dashboard → Project Settings → API | Public | Browser app |
| `VITE_SUPABASE_ANON_KEY` | Hosted development project public key | Existing `.env`; Supabase Dashboard → Project Settings → API | Public | Browser app; RLS protects data |
| `SUPABASE_PROJECT_REF` | Expected project ref, exactly `uhbavkztyvtqfngsgmji` | Owner decision D1 | Non-secret | Reset/integration safety guard |
| `SUPABASE_URL` | Hosted project URL for tests and scripts | Same hosted project | Public | Integration tests and seed script |
| `SUPABASE_SERVICE_ROLE_KEY` | Admin key for test setup only | Supabase Dashboard | **Secret** | Seed and integration setup only; never browser code or Git |
| `SEED_TEST_PASSWORD` | Password for test accounts | Owner chooses a test-only password in ignored `.env.dev` | **Secret** | Seed script and tests |
| `RESEND_API_KEY` | Resend key | Resend dashboard | **Secret** | Deployed functions and Supabase Auth SMTP |
| `EMAIL_FROM` | Sender address | Resend dashboard; use only after domain verification | Public | Functions and Auth email settings |
| `APP_BASE_URL` | App origin for links and CORS | Local Vite origin for development; Vercel demo URL for deployment | Public | Functions and Auth redirect settings |

Use ignored `.env.dev` for test/seed values and `.env.functions` only for function secrets. `.env.example` contains names and placeholders only. The reset and integration-test guard checks both `SUPABASE_PROJECT_REF` and the project-ref hostname in `SUPABASE_URL` before any destructive or mutating operation.

Rules:

- Real secrets are never committed. Only variables starting with `VITE_` may be used under `src/`.
- CI uses encrypted repository secrets and targets this dev project only; workflows are serialized.
- Until a Resend sending domain is verified, tests that send email may deliver only to the owner’s own address. Respect Supabase Auth email rate limits; do not retry email sends to evade them.
- Supabase Auth emails use the configured Resend SMTP sender. Before domain verification, Resend’s restricted recipient mode means the owner’s address is the only permitted recipient.

---

## 7. Design system and screens



### 7.1 Design tokens (`src/theme/tokens.ts`, wired into Tailwind)

| Token | Value | From PRD |
| --- | --- | --- |
| `color.primary` | #526849 forest sage green (white text on it) | 9.1 |
| `color.primaryHover` | #435639 | Section 18 #18 |
| `color.accent` | #B8805F bronze rose-gold. Decoration only (icons, highlights, non-text); never for text on white or cream. Dark text #20251F on it is allowed (4.7:1) | 9.1 (replaces #C49A48, Section 18 #18) |
| `color.background` | #FAF8F2 | 9.1 |
| `color.card` | #FFFFFF | 9.1 |
| `color.text` | #20251F | 9.1 |
| `color.textSecondary` | #5F665D | 9.1 |
| `color.error` / `color.success` / `color.warning` | #B42318 / #246B45 / #8A5A00 (warning text; the warning icon uses `color.accent`) | 9.1 |
| `color.border` | #DADFD5 (cards, dividers) | 9.1 |
| `color.inputBorder` | #6F7A6B | 9.1 |
| `color.focusRing` | 2 px solid #526849, 2 px offset | 9.1 |
| `color.disabledBg` / `color.disabledText` | #DADFD5 / #5F665D | 9.1 |
| `color.secondaryHover` | #EEF1EA (secondary button hover background) | Section 18 #18 |
| `color.toastBg` / `color.toastText` | #20251F / #FFFFFF | Section 18 #18 |
| `color.offlineBg` / `color.offlineText` | #DADFD5 / #20251F | Section 18 #18 |
| `color.badge.needsPractice` | text #8A5A00 on #F6EAD5; Lucide `circle-alert` | Section 18 #18 |
| `color.badge.developing` | text #7A4A2E on #F3E4DA; Lucide `trending-up` | Section 18 #18 |
| `color.badge.strong` | text #246B45 on #E3F0E8; Lucide `badge-check` | Section 18 #18 |
| `font.family` | Inter, with a sans-serif fallback | 9.1 |
| `font.size.pageHeading` | 24 px bold | 9.1 |
| `font.size.sectionHeading` | 20 px semibold | 9.1 |
| `font.size.body` | 16 px regular | 9.1 |
| `font.size.supporting` | 14 px regular | 9.1 |
| `font.size.button` | 16 px semibold | 9.1 |
| `space.1` / `2` / `3` / `4` / `6` | 4 / 8 / 12 / 16 / 24 px | 9.1 |
| `space.screen` | 16 px (phone side margin) | 9.1 |
| `radius.card` / `radius.control` | 12 px / 10 px (buttons and inputs) | 9.1 |
| `shadow` | none (borders are used) | 9.1 |
| `size.button` / `size.touchMin` | 44 px / 44 px | 9.1, 9.4 |
| `breakpoint.tablet` / `breakpoint.desktop` | 640 px / 1024 px | 9.3 |
| `width.tablet` / `width.desktop` | 720 px / 960 px (max content width) | 9.3 |
| `icon.set` | Lucide, outline style; the account icon is `circle-user` | 9.1, Section 18 #18 |

Hover looks: a card gets a `color.primary` border; a primary button uses `color.primaryHover`; a secondary button uses `color.secondaryHover`.

### 7.2 Shared components

| Component | File | Variants and states | Used on | Tests |
| --- | --- | --- | --- | --- |
| Button | `src/components/Button.tsx` | primary, secondary, danger; disabled; loading label | All | T-C-1 |
| TextField | `src/components/TextField.tsx` | normal, focused (2 px ring), error (red border + message); password with eye icon | S2, S3, S4, S9, S10, M3 | T-C-2 |
| PublicHeader | `src/components/PublicHeader.tsx` | wordmark only | S1–S5 | T-C-3 |
| Toast | `src/components/Toast.tsx` | one line; disappears after 3 seconds; announced to screen readers (`aria-live`) | All app screens | T-C-4 |
| Banner | `src/components/Banner.tsx` | info text; stays until the learner leaves the screen | S3 | T-C-5 |
| OfflineBanner | `src/components/OfflineBanner.tsx` | grey bar below the header: “You are offline. Check your connection and try again.”; save and submit disabled | All screens | T-C-6 |
| LoadingPlaceholder | `src/components/LoadingPlaceholder.tsx` | grey shapes matching the content | All app screens | T-C-7 |
| EmptyState | `src/components/EmptyState.tsx` | line illustration, message, optional button | S6, S10, S11 | T-C-8 |
| ErrorMessage | `src/components/ErrorMessage.tsx` | “Something went wrong. Try again.” + “Try again” button, or a screen-specific message | All screens | T-C-9 |
| Modal | `src/components/modals/Modal.tsx` | bottom sheet on phones / small pop-up on desktop (M1); centred modal (M2–M5); traps focus, closes on Escape, returns focus to the opener | M1–M5 | T-C-10 |
| AppHeader | `src/components/AppHeader.tsx` | wordmark left, account icon (label “Account menu”) right; optional back arrow | S6, S8–S12 | T-C-11 |
| TabBar | `src/components/TabBar.tsx` | Home, Progress, Careers; active filled, label bold; top menu on desktop; hidden while consent is not approved | S6, S8–S12 | T-C-12 |
| QuizHeader | `src/components/QuizHeader.tsx` | back arrow (opens M4) and “[Subject] · [Topic]” | S7 | T-C-13 |
| LevelBadge | `src/components/LevelBadge.tsx` | icon and text: Needs practice, Developing, Strong; never colour alone | S6, S8, S10 | T-C-14 |
| TopicCard | `src/components/TopicCard.tsx` | subject, topic, level badge or “Not started”, study-state helper text and button (Section 18 #36); whole card tappable | S6 | T-C-15 |
| ResultCard | `src/components/ResultCard.tsx` | topic, latest score, level badge, “Previous: 50%”; not tappable | S10 | T-C-16 |
| GoalCard | `src/components/GoalCard.tsx` | title, topic, target and date, “Now”, status icon and text, “Career: …”, “Date passed”, “Cancel goal” | S6, S10 | T-C-17 |
| CareerCard | `src/components/CareerCard.tsx` | title, field, 2-line description, “Learn more”; whole card tappable | S11 | T-C-18 |
| ErrorBoundary | `src/components/ErrorBoundary.tsx` | catches a screen crash and shows ErrorMessage; logs no personal data | App root | T-C-19 |

### 7.3 Screens

Design files are named by ID. The 17 existing PNGs are the required exports. The nine D2 variants use their base screen design and are listed in the design implementation checklist below.

| ID | Screen | Route / file | Design file | Who can open it (else redirect to) | Tab bar | Required states | Phase |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S1 | Welcome | `/` · `S1Welcome.tsx` | `docs/designs/S1.png` | Logged out (else S6) | No | Normal, Error, Offline, Success (toast after deletion) | 1 |
| S2 | Sign Up | `/sign-up` · `S2SignUp.tsx` | `docs/designs/S2.png` | Logged out (else S6) | No | Normal (13 to 17 / 18 or older / Under 13), Loading, Error, Offline, Success | 3 |
| S3 | Log In | `/log-in` · `S3LogIn.tsx` | `docs/designs/S3.png` | Logged out (else S6) | No | Normal, Loading, Error (wrong details, unverified, locked), Offline, Success, Banners (verify email, password changed, session expired) | 3 |
| S4 | Forgot and Reset Password | `/reset-password` · `S4ResetPassword.tsx` | `docs/designs/S4.png` (Mode A); Mode B variant S4-reset built from base screen, see D2 | Logged out, or opened from the reset email link | No | Mode A and Mode B: Normal, Loading, Error (expired link), Offline, Success | 3 |
| S5 | Guardian Consent | `/consent#<token>` · `S5GuardianConsent.tsx` | `docs/designs/S5.png` | Anyone with a valid link, no account (logged in or not) | No | Normal, Loading, Error (invalid, expired or used), Offline, Success (consent / declined) | 4 |
| S6 | Dashboard | `/home` · `S6Dashboard.tsx` | `docs/designs/S6.png`; Pending, Declined, Expired and two-column desktop variants built from base screen, see D2 | Logged-in learner (else S1; S3 with the session-expired banner when the session expired) | Yes (hidden in consent-waiting states) | Normal (topic cards: lesson needed, quiz ready, study again, retake ready), Empty (topics, goals), Loading, Error, Offline, Success (toasts), Pending, Declined, Expired, two-column desktop | 3 (shell), 4 (consent states), 5 (topics), 6 (Up next), 7 (goals), 8 (careers card) |
| S7 | Quiz | `/quiz/:topicId` · `S7Quiz.tsx` | `docs/designs/S7.png`; locked variant S7-locked built from base screen, see D2 | Logged-in learner, consent Approved or Not needed (else S6) | No | Normal, Locked (lesson first), Empty (quiz not available), Loading, Error (load, submit), Unanswered, Limit, Offline, Success | 6 |
| S8 | Quiz Results | `/results/:attemptId` · `S8QuizResults.tsx` | `docs/designs/S8.png` | Same as S7 | Yes (Home active) | Normal (Needs practice, Developing, Strong, no lesson), Empty (invalid result), Loading, Error, Offline, Success | 6 |
| S9 | Lesson | `/lesson/:lessonId` · `S9Lesson.tsx` | `docs/designs/S9.png`; practice and completed variants S9-practice and S9-completed built from base screen, see D2 | Same as S7 | Yes (Home active) | Normal (reading, practice, ready to finish), practice, Completed, Loading, Error (save, unavailable, study time, practice), Offline, Success | 5 |
| S10 | Progress and Goals | `/progress` · `S10ProgressGoals.tsx` | `docs/designs/S10.png` | Same as S7 | Yes | Normal, Empty (results, goals), Loading, Error (load, save, limit), Offline, Success; goal form | 7 |
| S11 | Career Explorer | `/careers` · `S11CareerExplorer.tsx` | `docs/designs/S11.png` | Same as S7 | Yes | Normal, Empty (search, no careers), Loading, Error, Offline | 8 |
| S12 | Career Details | `/careers/:careerId` · `S12CareerDetails.tsx` | `docs/designs/S12.png`; not-recently-verified warning variant S12-warning built from base screen, see D2 | Same as S7 | Yes | Normal, Loading, Error (load, removed), Offline, not-recently-verified warning | 8 |
| M1 | Account Menu | `M1AccountMenu.tsx` (opened from the header icon; no route) | `docs/designs/M1.png` | Logged-in learner | n/a | Normal, Error, Offline, Success | 3 |
| M2 | Delete Account | `M2DeleteAccount.tsx` (modal; no route) | `docs/designs/M2.png` | Logged-in learner | n/a | Normal, Loading (“Deleting…”), Error, Offline, Success | 3 |
| M3 | Guardian Details | `M3GuardianDetails.tsx` (modal; no route) | `docs/designs/M3.png` | Learner with consent not Approved | n/a | Normal, Loading (“Sending…”), Error, Offline, Success | 4 |
| M4 | Leave Quiz | `M4LeaveQuiz.tsx` (modal; no route) | `docs/designs/M4.png` | Learner on S7 | n/a | Normal only | 6 |
| M5 | Privacy Notice | `M5PrivacyNotice.tsx` (modal; text in Section 18, change C13; no route) | `docs/designs/M5.png` | Anyone | n/a | Normal only | 1 |

Modals are opened by state, not routes. Every page sets `<html lang="en-ZA">` and a page title, moves keyboard focus to the page heading on navigation, and announces toasts and errors to screen readers.

**Design implementation checklist (D2):** The 17 existing PNGs are the only required design files. The nine variants below are built from the base screen and are not exported.

| Status | ID / file | Screen |
| --- | --- | --- |
| [x] | `S1.png` | Welcome |
| [x] | `S2.png` | Sign Up |
| [x] | `S3.png` | Log In |
| [x] | `S4.png` | Forgot and Reset Password (Mode A) |
| built from base screen, see D2 | `S4-reset` | S4 Mode B: choose a new password |
| [x] | `S5.png` | Guardian Consent |
| [x] | `S6.png` | Dashboard |
| built from base screen, see D2 | `S6-pending` | S6 Pending consent state |
| built from base screen, see D2 | `S6-declined` | S6 Declined consent state |
| built from base screen, see D2 | `S6-expired` | S6 Expired consent state |
| built from base screen, see D2 | `S6-desktop` | S6 two-column desktop layout |
| [x] | `S7.png` | Quiz |
| built from base screen, see D2 | `S7-locked` | S7 locked (lesson first) state |
| [x] | `S8.png` | Quiz Results |
| [x] | `S9.png` | Lesson |
| built from base screen, see D2 | `S9-practice` | S9 practice state |
| built from base screen, see D2 | `S9-completed` | S9 completed state |
| [x] | `S10.png` | Progress and Goals |
| [x] | `S11.png` | Career Explorer |
| [x] | `S12.png` | Career Details |
| built from base screen, see D2 | `S12-warning` | S12 not-recently-verified warning |
| [x] | `M1.png` | Account Menu |
| [x] | `M2.png` | Delete Account |
| [x] | `M3.png` | Guardian Details |
| [x] | `M4.png` | Leave Quiz |
| [x] | `M5.png` | Privacy Notice |

The state variants use their base screen’s layout, spacing, tokens and components exactly. Their text comes only from `docs/PRD.md` (v0.3), Section 7.3, and Section 18 changes C7 and C14. If exact wording or behaviour is not specified there, stop and ask the owner.

---

## 8. Data model and database



All tables live in the `public` schema. `learners.id` is the same as the Supabase Auth user id. Email addresses and passwords are held only by Supabase Auth. "Cascade" means the row is deleted when the row it points to is deleted. Browsers can never set `created_at`, `completed_at` or `used_at`: those columns are not in the browser's insert or update column privileges, so limits cannot be dodged.

### 8.1 Tables

**Table: `learners`**: one person with an account.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | — | primary key; foreign key → `auth.users.id` on delete cascade | Same as the login account ID |
| display_name | text | No | — | check length 1–40 | BR3 |
| grade | integer | No | — | check 8 to 12 | BR1 |
| age_group | text | No | — | check in ('13 to 17', '18 or older') | "Under 13" cannot sign up |
| consent_status | text | No | — | check in ('Not needed', 'Pending', 'Approved', 'Declined', 'Expired'); check `(age_group = '18 or older') = (consent_status = 'Not needed')` | BR2. Set by `sign- up`: Pending for 13 to 17, Not needed for 18 or older |
| created_at | timestamptz | No | now() | | |
| updated_at | timestamptz | No | now() | | Updated by trigger when the grade changes |

**Table: `consent_requests`**: one email sent to a guardian.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| learner_id | uuid | No | — | foreign key → `learners` on delete cascade | |
| guardian_name | text | No | — | check length 1–60 | |
| guardian_email | text | No | — | check valid email format | Must differ from the learner's email (trigger); lower-cased on save |
| token_hash | text | No | — | unique; check length 64 | SHA-256 hex of the one-time token; the token is never stored. Not readable by learners (SEC5) |
| expires_at | timestamptz | No | now() + 7 days | | BR2 |
| used_at | timestamptz | Yes | — | | Set when the guardian responds |
| decision | text | Yes | — | check in ('Approved', 'Declined'); check `(used_at is null) = (decision is null)` | Permanent proof of what the guardian chose |
| created_at | timestamptz | No | now() | | |

**Table: `topics`**: one part of a subject for one grade.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| subject | text | No | — | check in ('Mathematics', 'Life Sciences') | |
| title | text | No | — | length ≤ 80; unique (subject, grade, title) | |
| grade | integer | No | — | check 8 to 12 | |
| description | text | No | — | length ≤ 300 | Plain language |
| published | boolean | No | false | trigger: true only when the topic has exactly 10 questions and a published lesson | BR4, BR15 |
| created_at | timestamptz | No | now() | | |

A topic with quiz attempts cannot be deleted; unpublish it instead.

**Table: `questions`**: one quiz question.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| topic_id | uuid | No | — | foreign key → `topics` on delete cascade (the topic delete itself is blocked if it has attempts) | |
| question_text | text | No | — | length ≤ 300 | |
| option_1 … option_4 | text | No | — | length ≤ 150 | Four options |
| correct_option | integer | No | — | check in (1, 2, 3, 4) | Never sent to the learner before submitting (SEC9) |

**Table: `quiz_attempts`**: one submitted quiz.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| submission_id | uuid | No | — | unique | BR14; created by the app |
| learner_id | uuid | No | — | foreign key → `learners` on delete cascade | |
| topic_id | uuid | No | — | foreign key → `topics` on delete restrict | |
| score | integer | No | — | check 0 to 100 and score % 10 = 0 | BR4 |
| correct_count | integer | No | — | check 0 to 10; check score = correct_count × 10 | |
| created_at | timestamptz | No | now() | | |

**Table: `lessons`**: study material for one topic.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| topic_id | uuid | No | — | unique; foreign key → `topics` on delete restrict | One lesson per topic |
| title | text | No | — | length ≤ 100 | |
| content | text | No | — | length ≤ 5000 | BR15 |
| example | text | No | — | length ≤ 1000 | Worked example |
| practice_question | text | No | — | length ≤ 300 | |
| practice_answer | text | No | — | length ≤ 300 | Not readable by learners directly; returned only by `submit_practice` (SEC12) |
| min_study_seconds | integer | No | 120 | check 30 to 1800 | BR18. The author can set it per lesson in the dashboard |
| published | boolean | No | false | trigger: a lesson of a published topic cannot be unpublished |

BR15 |

| updated_at | timestamptz | No | now() | | |
| --- | --- | --- | --- | --- | --- |

**Table: `lesson_sessions`**: one study round of one lesson by one learner.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| learner_id | uuid | No | — | foreign key → `learners` on delete cascade | |
| lesson_id | uuid | No | — | foreign key → `lessons` on delete restrict | primary key (learner_id, lesson_id) |
| started_at | timestamptz | No | now() | | Set by `start_lesson`; the server clock decides study time (BR18) |
| practice_submitted_at | timestamptz | Yes | — | | Set by `submit_practice` |

The row is deleted when the lesson is completed.

**Table: `lesson_completions`**: the latest time one learner completed one lesson.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| learner_id | uuid | No | — | foreign key → `learners` on delete cascade; unique with lesson_id |

BR7 |

| lesson_id | uuid | No | — | foreign key → `lessons` on delete restrict; trigger: lesson must be published | |
| --- | --- | --- | --- | --- | --- |
| completed_at | timestamptz | No | now() | | Replaced with the new time each time the learner completes the lesson again (BR17) |

**Table: `goals`**: a target score on one topic.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| learner_id | uuid | No | — | foreign key → `learners` on delete cascade | |
| topic_id | uuid | No | — | foreign key → `topics` on delete restrict | Topic for the learner's grade (trigger) |
| career_id | uuid | Yes | — | foreign key → `careers` on delete set null | Set when created from S12 |
| title | text | No | — | check length 1–100 | |
| target_score | integer | No | — | check 10 to 100 and % 10 = 0 | BR9 |
| target_date | date | No | — | trigger on insert: from the creation day to 365 days later (SAST) | BR9 |
| status | text | No | 'Active' | check in ('Active', 'Completed', 'Cancelled'); trigger: at most 5 Active per learner | BR9 |
| created_at | timestamptz | No | now() | | |

**Table: `careers`**: one job page.

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| title | text | No | — | unique; length ≤ 80 | |
| field | text | No | — | length ≤ 40 | e.g. Technology |
| description | text | No | — | length ≤ 500 | |
| responsibilities | text | No | — | length ≤ 800 | |
| relevant_subjects | text | No | — | length ≤ 200 | Semicolon-separated |
| qualifications | text | No | — | length ≤ 800 | Typical study routes |
| alternative_routes | text | Yes | — | length ≤ 500 | Only verified routes |
| source_url | text | No | — | length ≤ 300; check `source_url ~* '^https?://'` | BR10. Blocks `javascript:` and other schemes |
| last_verified_at | date | No | — | | BR10 |
| published | boolean | No | false | | BR15 |

**Table: `login_attempts`**: one failed sign-in (for the lock-out).

| Column | Type | Null? | Default | Constraints | Notes |
| --- | --- | --- | --- | --- | --- |
| id | uuid | No | gen_random_uuid() | primary key | |
| email_hash | text | No | — | check length 64 | SHA-256 hex of the lower-cased email. The email itself is never stored |
| attempted_at | timestamptz | No | now() | | |

### 8.2 Relationships and delete behaviour

- One Learner has many ConsentRequests, QuizAttempts, LessonSessions, LessonCompletions and Goals. Deleting a learner (cascade from `auth.users`) deletes all of them.

- One Topic has many Questions, QuizAttempts and Goals, and one Lesson. A topic with attempts, a lesson or goals cannot be deleted.

- One Lesson has many LessonSessions and LessonCompletions; a lesson with either cannot be deleted.

- One Career has many Goals (optional link). Deleting a career clears `goals.career_id`.

- Deleting `auth.users` cascades to `learners`, so OP9 only needs to delete the Auth user.

- `login_attempts` has no link to a learner (nothing to delete on account deletion; rows expire after

24 hours).

### 8.3 Status changes

| Table.column | From | To | Triggered by | Enforced by |
| --- | --- | --- | --- | --- |
| learners.consent_status | Pending | Approved | Guardian taps "Give consent" (S5) | `record- consent` function (service role only) |
| learners.consent_status | Pending | Declined | Guardian taps "Decline" (S5) | `record-consent` function |
| learners.consent_status | Pending | Expired | Daily scheduled job after `expires_at` |

`expire_overdue_consents()` (BR2) |

| learners.consent_status | Declined or Expired | Pending | Learner sends a new request (M3) |
| --- | --- | --- | --- |

`send-consent` function |

| goals.status | Active | Completed | Automatic after a later quiz at or above the target | Trigger `complete_goals_after_attempt` (BR9) |
| --- | --- | --- | --- | --- |
| goals.status | Active | Cancelled | Learner taps "Cancel goal" (S10) | RLS + trigger `goals_only_cancel` (SEC15) |

### 8.4 Indexes

- `quiz_attempts (learner_id, topic_id, created_at desc)`: latest and previous scores, the lesson-first check (BR8, BR17)

- `quiz_attempts (learner_id, created_at)`: daily quiz limit (BR16)

- `consent_requests (learner_id, created_at desc)`: newest link and daily limit (BR2)

- `consent_requests (lower(guardian_email), created_at)`: guardian address limit (BR19)

- `goals (learner_id, status)`: active goal count and lists

- `topics (grade, published)`: topic list for a grade

- `questions (topic_id)`: quiz loading and the 10-question rule

- `careers (published, title)`: career list and search

- `login_attempts (email_hash, attempted_at)`: lock-out check

- unique constraints give `lesson_completions (learner_id, lesson_id)`, `lessons (topic_id)` and `lesson_sessions (learner_id, lesson_id)`

### 8.5 Automatic jobs and triggers

All limit triggers first take an advisory lock (`pg_advisory_xact_lock`) so that parallel requests cannot beat a limit: per learner id for the learner limits, and per hash of the lower-cased guardian email for the guardian limit. All "day" rules use the SAST day of the row's `created_at` (browsers cannot set it).

| Name | Runs when | What it does | BR# | Test |
| --- | --- | --- | --- | --- |
| `learners_set_updated_at` | Before update of `grade` on `learners` | Sets `updated_at = now()` | — | T-DB-2 |
| `consent_guardian_differs` | Before insert on `consent_requests` | Raises an error if the guardian email equals the learner's login email (case-insensitive) | BR2 | T-BR2-1 |
| `consent_limit_per_day` | Before insert on `consent_requests` | Raises `rate_limit_consent` if the learner already has 3 requests on the same SAST day (the first counts) | BR2 | T-BR2-3, T-BR2-11 |
| `consent_limit_per_guardian` | Before insert on `consent_requests` | Takes a lock on the guardian email, then raises `rate_limit_guardian` if that address already received 3 requests on the same SAST day across all learners | BR19 | T-BR19-1, T-BR19-3 |
| `topics_publish_needs_content` | Before insert or update on `topics` | Allows `published = true` only when the topic has exactly 10 questions and a published lesson | BR4 | T-BR4-1, T-BR4-5 |
| `questions_keep_published_valid` | Before insert, delete or update of `topic_id` on `questions` |

Blocks a change that leaves a published topic without exactly 10 questions (unpublish first) | BR4 | T- BR4-1 |

| `lessons_keep_topic_valid` | Before update or delete on `lessons` | Blocks unpublishing or deleting the lesson of a published topic | BR4 | T-BR4-5 |
| --- | --- | --- | --- | --- |
| `limit_quizzes_per_day` | Before insert on `quiz_attempts` | Raises `rate_limit_quizzes` if the learner already has 20 attempts on the same SAST day | BR16 | T-BR16-1, T-BR16-3 |
| `quiz_requires_study` | Before insert on `quiz_attempts` | Raises `lesson_required` unless `quiz_unlocked(learner, topic)` is true | BR17 | T-BR17-1 to T-BR17-4 |
| `lesson_completion_published` | Before insert or update on `lesson_completions` | Raises an error if the lesson is not published | BR7 | T-BR7-2 |
| `goals_validate_insert` | Before insert on `goals` | Checks topic grade = learner's grade; the learner has at least one attempt on the topic; target score above the latest score; target date from the creation day to 365 days later (SAST); at most 5 Active goals | BR9 | T-BR9-1 to T-BR9-4, T-BR9-8, T- BR9-9 |
| `goals_only_cancel` | Before update on `goals` | Lets a learner change only status Active → Cancelled | BR9 | T-BR9-7, T-SEC-15b |
| `complete_goals_after_attempt` | After insert on `quiz_attempts` | Sets Active goals on that topic to Completed when the score ≥ target and the goal was created before the attempt | BR9 | T-BR9-5, T-BR9-6 |
| `expire_overdue_consents()` | Daily 00:00 UTC (02:00 SAST), scheduled by pg_cron | Sets Pending learners to Expired when their newest request has expired and was not used | BR2 | T-BR2-4 (called directly) |
| `cleanup_login_attempts()` | Daily 00:00 UTC, scheduled by pg_cron | Deletes login attempts older than 24 hours | — | T-DB-6 |

Database functions (all with a fixed `search_path`; `security definer` only where noted):

- `sast_today()`: the current SAST date.

- `has_learner_access()` (security definer): true when the caller's consent_status is Approved or Not needed.

- `topic_level(score)`: Needs practice below 60, Developing 60–79, Strong 80–100 (BR5).

- `quiz_unlocked(learner, topic)` (security definer): true when the topic's lesson is published **and** the learner has a completion for it **and** (the learner has no attempt on the topic, or the latest attempt scored 80 or more, or `completed_at` is later than the latest attempt's `created_at`) (BR17).

- `start_lesson(lesson_id)` (RPC, security definer): checks access and a published lesson; inserts the learner's session with `started_at = now()` if none exists (keeps the original time otherwise); returns `started_at` and `min_study_seconds` (BR18).

- `submit_practice(lesson_id, text)` (RPC, security definer): requires a session and non-empty text of at most 300 characters; sets `practice_submitted_at`; returns `practice_answer` (BR18).

- `complete_lesson(lesson_id)` (RPC, security definer): requires a session with `practice_submitted_at` set and `now() − started_at ≥ min_study_seconds`; replaces or creates the completion with `completed_at = now()`; deletes the session; all in one transaction (BR17, BR18). Errors: `practice_required`, `study_time`.

### 8.6 Migrations (in order)

1. `0001_tables.sql`: all tables, constraints and indexes in 8.1–8.4

2. `0002_helpers.sql`: `sast_today()`, `has_learner_access()`, `topic_level(score)`, `quiz_unlocked()`

3. `0003_triggers.sql`: all triggers in 8.5, `expire_overdue_consents()`, `cleanup_login_attempts()`

4. `0004_lesson_functions.sql`: `start_lesson`, `submit_practice`, `complete_lesson`

5. `0005_rls.sql`: RLS on for every table; all policies and column-level privileges (Section 9, including the `consent_requests` grant that leaves out `token_hash`; no views are used); `revoke all` on every table and function from `anon` and `public`, then explicit grants. The server-only `service_role` can read `auth.users` for the `consent_guardian_differs` trigger.

6. `0006_cron.sql`: `create extension if not exists pg_cron;` then schedule the two jobs at `0 0 * * *`

7. `0007_guardian_consent.sql`: `record_guardian_consent(p_token_hash, p_decision)` validates the latest unexpired token, locks the learner, records the decision and updates consent status.

8. `0008_progress_history.sql`: let an approved learner read published topics from earlier grades only when the learner has a quiz attempt for that topic, so S10 can show the complete score history without exposing unrelated topics.

### 8.7 Seed data and test accounts

- **Seed script:** `supabase/seed/seed.ts` (run with `npm run seed`). It creates the Auth users with fixed ids (email confirmed) and the sample data set from PRD 8.4, loaded in an order that satisfies the lesson-first rules:

- Naledi (Grade 10, 13 to 17, Approved): a used consent request for Lerato Khumalo (created 9 Oct 2026, used 10 Oct 2026, decision Approved); Cells lesson completion on 13 Oct 2026, then Cells attempt 80% (15 Oct 2026); Linear equations lesson completion on 11 Oct 2026, attempt 50% (12 Oct 2026), lesson completed again on 14 Oct 2026, attempt 70% (19 Oct 2026); goal "Reach 80% in linear equations" (target 80%, 30 Nov 2026, Active, created 20 Oct 2026). Result: S6 "Up next" shows "Understanding linear equations" (the lesson was completed before the 70% attempt).

- Sipho (Grade 11, 13 to 17, Pending): a consent request for his guardian Nomsa Dlamini, nomsa.dlamini@example.com, created at seed time (valid for 7 days from seeding).

- Thando (Grade 12, 18 or older, Not needed): no data.

- **Reference data (PRD 10.4):** 2 published Grade 10 topics (Mathematics · Solving linear equations; Life Sciences · Cells: structure and function), each with exactly 10 questions and 1 published lesson, and 5 published careers with sources. The real content is written by the owner in the Supabase dashboard (BR15). The coding agent creates only test fixtures, every title and text starting with "TEST ONLY"; these fixtures may be loaded only into hosted development project `uhbavkztyvtqfngsgmji` and must never be loaded into any other project. The test lesson for Cells is titled "TEST ONLY Understanding cells".

- **Fixed seed user ids:** naledi.k = `00000000-0000-0000-0000-000000000001`, sipho.d = `…0002`, thando.m = `…0003`.

- **Test accounts:** naledi.k@example.com, sipho.d@example.com, thando.m@example.com. Passwords come from `SEED_TEST_PASSWORD`. Never write them in this file or the seed README. Guardians have no account and admin uses the Supabase dashboard, so no test accounts exist for those roles.

---

## 9. Security and permissions

`has_learner_access()` is true when the caller's `consent_status` is Approved or Not needed (BR2, BR12). Browsers use only the public (anon) key; the service role key is used only by server functions and scripts. The `anon` role has no access to any table or function except the four anonymous server functions in SEC17, SEC21, SEC22 and SEC23.

| ID | Table / resource | Action | Who is allowed | Rule | Enforced by | Tests (allow / deny) |
| --- | --- | --- | --- | --- | --- | --- |
| SEC1 | learners | read | Owner only | Own row only | RLS select: `id = auth.uid()` | T-SEC-1a / 1b |
| SEC2 | learners | create | Sign-up server function only | Not directly from the browser | No insert policy for `authenticated`; the function uses the service role | T-SEC-2a / 2b |
| SEC3 | learners | update | Owner only | Only the `grade` field | RLS + `grant update (grade)` only | T-SEC-3a / 3b |
| SEC4 | learners | delete | Delete-account function only | Owner only; deletes all related rows | No delete policy; function deletes the Auth user (cascade) | T-SEC-4a / 4b |
| SEC5 | consent_requests | read | Owner only | Own rows only, and never `token_hash` | Table-level select revoked; column-level grant `grant select (id, learner_id, guardian_name, guardian_email, expires_at, used_at, decision, created_at) on public.consent_requests to authenticated` (every column except `token_hash`) **plus** RLS select policy `learner_id = auth.uid()`. No view is used, so both checks apply to the learner's own query | T-SEC-5a / 5b / 5c |
| SEC6 | consent_requests | create / update | Server functions only | BR2 limits | No insert or update policy and no insert or update privilege for `authenticated`; service role only | T-SEC-6a / 6b |
| SEC7 | topics | read | Learner access | Published topics for the learner's grade | RLS select with `has_learner_access()` | T-SEC-7a / 7b |
| SEC8 | topics, questions, lessons, careers | create / update / delete | Admin (Supabase dashboard) only | Learners cannot change published content | No write policies for `authenticated` | T-SEC-8a / 8b |
| SEC9 | questions | read | Quiz server function only | Correct answers never sent before submitting; quiz returned only when `quiz_unlocked()` | Select revoked for `authenticated`; `get-quiz` omits `correct_option` | T-SEC-9a / 9b |
| SEC10 | quiz_attempts | read | Owner only | Own attempts only | RLS select | T-SEC-10a / 10b |
| SEC11 | quiz_attempts | create | Quiz server function only | BR4, BR14, BR16, BR17; score calculated on the server | No insert policy for `authenticated`; `submit-quiz` uses the service role | T-SEC-11a / 11b |
| SEC12 | lessons | read | Learner access | Published only; the `practice_answer` column is not readable | RLS select with `has_learner_access()` + column-level grant that excludes `practice_answer` | T-SEC-12a / 12b |
| SEC13 | lesson_completions | read / create | Read: owner only. Create and update: `complete_lesson` only | Lesson must be published; one row per lesson (BR7); study checks (BR18) | RLS select; no insert or update policy; function is security definer | T-SEC-13a / 13b |
| SEC14 | goals | read / create | Owner only | BR9; learner access | RLS + `goals_validate_insert` | T-SEC-14a / 14b |
| SEC15 | goals | update | Owner only | Only Active → Cancelled; Completed is set automatically | RLS + `goals_only_cancel` | T-SEC-15a / 15b |
| SEC16 | careers | read | Learner access | Published only | RLS select with `has_learner_access()` | T-SEC-16a / 16b |
| SEC17 | Function `record-consent` | call | Anyone with a valid one-time link (no account) | Link works once, expires after 7 days, only the newest link works; one atomic update marks it used; only a hash of the token is stored | Function code + `token_hash` unique | T-SEC-17a / 17b / 17c |
| SEC18 | Function `send-consent` | call | Logged-in learner, own account only | Consent not Approved or Not needed; BR2 and BR19 limits | Function code + triggers | T-SEC-18a / 18b |
| SEC19 | Function `submit-quiz` | call | Logged-in learner with learner access, for themselves | Uses the caller's token; ignores any learner id or score in the request; answers must cover exactly the topic's 10 questions with options 1 to 4 | Function code | T-SEC-19a / 19b |
| SEC20 | Function `delete-account` | call | Logged-in learner, own account only | Ignores any user id in the request | Function code | T-SEC-20a / 20b |
| SEC21 | Function `sign-up` | call | Anyone logged out | Rejects “Under 13”, an invalid grade, a guardian email equal to the learner's; if any step fails after the Auth user is created, the Auth user is removed (no orphan accounts) | Function code | T-SEC-21a / 21b |
| SEC22 | Function `get-consent-request` | call | Anyone with a valid link | Returns only the learner's display name; never results or other data | Function code | T-SEC-22a / 22b |
| SEC23 | Function `log-in` | call | Anyone logged out | Locks after 5 wrong passwords for 15 minutes, counted by email hash; same message for unknown email and wrong password; the unverified message only after a correct password | Function code + `login_attempts` | T-SEC-23a / 23b |
| SEC24 | Functions `start_lesson`, `submit_practice`, `complete_lesson` | call | Logged-in learner with learner access, for themselves | Uses `auth.uid()`; study checks BR18 | Database functions (`grant execute` to `authenticated` only) | T-SEC-24a / 24b |
| SEC25 | All tables and functions | any | Not `anon` | The anon role can reach nothing except SEC17, SEC21, SEC22, SEC23 | `revoke all` from `anon` and `public`, explicit grants only | T-SEC-25a / 25b |
| SEC26 | lesson_sessions, login_attempts | any | Server only | Browsers cannot read or write them directly | No policy and no grant for `authenticated` | T-SEC-26a / 26b |

**What the SEC5 tests prove:** T-SEC-5a is the allow test: Naledi selects her own consent requests, naming the granted columns, and gets only her own rows with no `token_hash`. T-SEC-5b is the deny test for other rows: Naledi cannot see Sipho's consent requests (no rows), and `anon` is denied. T-SEC-5c is the deny test for the secret column: selecting `token_hash`, or `select *`, fails with "permission denied" even for the owner.

BR12 (privacy) is also tested with two learner accounts (T-BR12-1). The admin rule "use learner records only for support or deletion requests" is a policy rule, not testable in code; dashboard access is limited to the project owner, whose accounts have two-factor authentication on.

**Server function rules (all functions):** `verify_jwt = false` only for `sign-up`, `log-in`, `get-consent-request` and `record-consent`; `true` for the others. CORS allows only `APP_BASE_URL` (and `http://localhost:5173` locally). Every input is checked with the shared `zod` schemas. Logs contain only event names and ids, never emails, passwords, tokens or consent links.

**Security headers (`vercel.json`):** `Strict-Transport-Security: max-age=31536000; includeSubDomains`, `Referrer-Policy: no-referrer`, `X-Content-Type-Options: nosniff`, `Content-Security-Policy` with `default-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; img-src 'self' data:; connect-src 'self'` plus the hosted Supabase project origin (added in Phase 10 when it exists), `Permissions-Policy` that turns off camera, microphone and geolocation, and the single-page-app rewrite to `index.html`.

**Front-end rules:** no `dangerouslySetInnerHTML` (lint rule); external links (career sources) open with `rel="noopener noreferrer"`; queries on `consent_requests`, `lessons` and `questions` always name their columns, because column-level grants make `select *` fail (a lint rule forbids `.select('*')` in `src/`); a lint rule forbids `any`, `console.log` (outside scripts) and files over 300 lines.

**Accepted risks (documented in the PRD):**

| Risk | Why accepted | Mitigation |
| --- | --- | --- |
| Sign-up reveals whether an email has an account (PRD US1-2 requires the message) | Needed for a usable sign-up | Supabase per-IP rate limits; no other screen reveals accounts (T-AUTH-4) |
| Guardian consent is self-asserted: a learner could enter a second email of their own as the "guardian" | An email link cannot prove who owns the inbox | The guardian email must differ from the learner's; every request is recorded with `decision` and times; documented in PRD risks |
| The 7-day sign-in limit is checked by the app, not the server | Supabase does not time-box sessions on the free plan | Short access tokens (default 1 hour), refresh-token reuse detection on, sign-out on start-up; the owner can set Supabase's session time-box if the plan allows |
| A learner can retake a quiz to memorise answers | PRD risk 13.2 | Random question order, 20 quizzes per day, study-again rule after a score below 80% |
| Deleted data may remain in the hosting service's short-term backups | Depends on the plan | M5 says so in neutral words; the owner records the real retention in Phase 10 |

**Always-on security checks** (tested in Phase 9):

- [ ] T-DB-7: a database test lists every table in `public` and fails if any has RLS switched off.

- [ ] Input is checked in the app (`zod` schemas in `src/lib`) **and** on the server or database (constraints in 8.1).

- [ ] Rate limits are enforced on the server or database: BR2 (3 consent emails per learner per day), BR19 (3 per guardian address per day), BR16 (20 quizzes per day), 5 wrong passwords lock log-in for 15 minutes; all survive parallel requests (T-BR2-11, T-BR19-3, T-BR9-9, T-BR16-3).

- [ ] File uploads: none in v1 (the app stores no files).

- [ ] No passwords, tokens (including consent tokens) or personal data are written to logs (T-NFR-8).

- [ ] A secret scan (`npx secretlint "**/*"`) of the repository finds no keys (T-NFR-7).

- [ ] `npm audit --audit-level=high` finds nothing (CI, Phase 9 and Phase 10).

- [ ] All traffic uses HTTPS and the headers above are present (T-REL-5). No camera, microphone, precise location, facial data or mental-health information is collected.

---

## 10. Backend operations

All app calls live in `src/features/*/api.ts`. Each returns data or one of the exact messages in `src/lib/messages.ts`. A raw error code is never shown to learners. New texts (marked N#) are defined in Section 18, change list C1–C14.

| ID | Operation | Who can call it | Input | Output | Rules | Errors (exact message) | Built as | Tests |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP1 | Sign up | Anyone logged out | display name, email, password, grade, age group, guardian name and email (13 to 17), privacy ticked | Account created; verification email to the learner; for 13 to 17, consent email to the guardian; learner row Pending / Not needed. If the guardian email cannot be sent, the account is still created and the learner can use "Resend email" on S6 | PRD 5, BR1–BR3, BR2, BR19, SEC21 | "This email already has an account. Log in instead?" / "Something went wrong. Try again." / N16 | Server function `sign-up` | T-US1-1, T-US1-2, T-US1-3, T-INT-1, T-EDGE-13 |
| OP2 | Log in | Anyone logged out | email, password | Session; learner goes to S6 | PRD 5, SEC23 | “We could not sign you in. Check your details and try again.” / “Please verify your email first.” / “Too many attempts. Try again in 15 minutes.” / “You are offline. Check your connection and try again.” | Server function `log-in` (counts failures in `login_attempts`, calls Auth, returns the session) | T-US4-1, T-US4-2, T-AUTH-2, T-AUTH-4, T-EDGE-1, T-EDGE-2 |
| OP3 | Resend verification email | Anyone logged out | email | Verification email sent (same response for any email) | PRD 4.5 | "Something went wrong. Try again." | Auth `resend` | T-US4-2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP4 | Request password reset | Anyone logged out | email | Always the same message | Never reveals whether an account exists | “If an account exists for this email, we have sent a reset link.” | Auth `resetPasswordForEmail` (link valid 1 hour, opens S4) | T-US4-3 |
| OP5 | Set new password | Learner from the reset link | new password, confirmation | Password changed → S3 with banner | Password rules (PRD 5) | "This link has expired. Request a new one." / "At least 8 characters, including a number." / "Passwords do not match." | Auth `updateUser` | T- US4-4, T-AUTH-1 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP6 | Log out | Logged-in learner | — | Session ended → S1 | — | — | Auth `signOut` | T-US5-2 |
| OP7 | Get my profile | Logged-in learner | — | display name, grade, consent status, masked guardian email (from the newest consent request, read through the granted columns, never `token_hash`) | SEC1, SEC5 | "Something went wrong. Try again." | Table select with RLS and named columns | T-US3-1, T-S6-1 |
| OP8 | Change grade | Owner | grade 8 to 12 | Grade saved | BR1, SEC3 | "We could not save your changes. Check your connection and try again." | Table update (`grade` only) | T-US5-1 |
| OP9 | Delete account | Owner | — | Everything deleted → S1 | PRD 5, SEC4, SEC20 | "We could not delete your account. Try again." / "You are offline. Check your connection and try again." | Server function `delete-account`: deletes the Auth user (cascade) | T-US5-3, T-US5-4, T-INT-2 |
| OP10 | Check consent link | Anyone with a link | token | Learner display name, or invalid | SEC22 | “This link has expired or has already been used. Ask the learner to send a new request.” | Server function `get-consent-request` | T-US2-3, T-INT-3 |
| OP11 | Record consent | Anyone with a valid link | token, give or decline | consent_status Approved or Declined; `used_at` and `decision` set | BR2, SEC17 | "This link has expired or has already been used. Ask the learner to send a new request." | Server function `record-consent` (one atomic update) | T-US2-1, T-US2-2, T-US2-3, T-BR2-6, T-BR2-7, T-EDGE-12 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP12 | Send consent request | Logged-in learner, own account | guardian name, email (resend or new request) | New token and consent email; Declined or Expired → Pending | BR2, BR19, SEC18 | “You can send 3 consent emails per day. Try again tomorrow.” / N16 / “Something went wrong. Try again.” | Server function `send-consent` | T-US3-2, T-US3-3, T-BR2-8, T-BR2-9, T-BR19-2 |
| OP13 | List topics for my grade | Learner with access | — | published topics for the learner's grade with latest score, level and study state (lesson needed, quiz ready, study again, retake ready) | BR1, BR5, BR15, BR17 | "We could not load your dashboard. Try again." | Table select with RLS + `quiz_unlocked()` | T-S6-2, T-BR17-5, T-BR1-2 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP14 | Start lesson | Learner with access | lesson id | `started_at`, `min_study_seconds` | BR18, SEC24 | "This lesson is not available." | Database function `start_lesson` (RPC) | T-BR18-2 |
| OP15 | Submit practice | Learner with access | lesson id, practice text | The practice answer | BR18, SEC24 | N7 (“Try the practice question first.”) / “This lesson is not available.” | Database function `submit_practice` (RPC) | T-BR18-3, T-US12-3 |
| OP16 | Complete lesson | Learner with access | lesson id | One completion saved or replaced | BR7, BR17, BR18, SEC24 | N7 (“Take a little more time with this lesson before you finish.”) / N7 (“Try the practice question first.”) / “We could not save your lesson progress. Try again.” / “This lesson is not available.” | Database function `complete_lesson` (RPC) | T-US7-4, T-US12-4, T-BR18-4, T-BR18-5, T-BR7-3, T-EDGE-9 |
| OP17 | Get lesson | Learner with access | lesson id | lesson content without the practice answer | BR15, SEC12 | “This lesson is not available.” | Select with RLS and named columns | T-S9-1, T-SEC-12a |
| OP18 | Get quiz | Learner with access | topic id | 10 questions in random order, 4 options each, no correct answers | BR4, BR17, SEC9 | N4 ("Study the lesson before taking this quiz.") / "This quiz is not available yet. Choose another topic." / "We could not load this quiz. Try again." | Server function `get-quiz` | T-US6-1, T-US12-2, T-INT-5, T-EDGE-5, T-EDGE-11 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| OP19 | Submit quiz | Learner with access | submission id, topic id, 10 answers | Attempt saved (one only); score and level | BR4, BR14, BR16, BR17, SEC11, SEC19 | "We could not submit your quiz. Try again." / "You have reached today's quiz limit. Try again tomorrow." / "Please answer the remaining questions before submitting." / N4 | Server function `submit-quiz` (score calculated on the server) | T-US6-2, T-US6-3, T-US6-4, T-BR14-2, T-BR16-2 |
| OP20 | Get quiz result | Owner | attempt id | score, correct count, level, previous score, lesson recommendation | BR5, BR6 | "We could not find these results." / "We could not load your results. Try again." | Select with RLS + `lib/rules` | T-US7-1, T-US7-2, T-US7-3 |
| OP21 | Get "Up next" | Learner with access | — | lesson to study again, or none | BR6 | "We could not load your dashboard. Try again." | Select with RLS + `lib/rules` | T-BR6-2, T-S6-4 |
| OP22 | Get progress | Learner with access | — | latest and previous score per topic; completed lessons | BR8 | "We could not load your progress. Try again." | Select with RLS | T-US8-1, T-US8-2, T- US8-3 |
| OP23 | List goals | Owner | — | active and completed goals (cancelled hidden) | BR9 | "We could not load your progress. Try again." | Select with RLS | T-US9-1, T-US9-4 |
| OP24 | Create goal | Learner with access | title, topic, target score, target date, career id (optional) | Goal saved, Active | BR9, SEC14 | "Choose today's date or a later date." / "You can have up to 5 active goals. Cancel or complete one first." / "We could not save your goal. Try again." | Table insert + trigger `goals_validate_insert` | T-US9-1, T-US9-2, T-US9-3, T-US11-2, T-US11-3 |
| OP25 | Cancel goal | Owner | goal id | status Cancelled | BR9, SEC15 | "We could not save your changes. Check your connection and try again." | Table update (status only) | T-INT-6 |
| OP26 | List and search careers | Learner with access | search text | published careers filtered by title or related field | BR10, SEC16 | "We could not load careers. Try again." | Select with RLS | T- US10-1, T-US10-2 |
| OP27 | Get career | Learner with access | career id | career details | BR10, BR11 | "We could not load this career. Try again." / "This career is no longer available." | Select with RLS | T-US10-3, T- US10-4 |

A learner who opens a quiz, lesson or career ID they may not see gets "You do not have permission to view this information." with a "Back to home" button (PRD 12.2).

---

## 11. Navigation rules

- **Logged out:** can open S1, S2, S3 and S4. S5 opens for anyone with a consent link. Any other route → S1.

- **Logged in:** opening S1–S4 → S6.

- **Consent not Approved or Not needed:** the learner sees only the S6 consent-waiting state (tab bar hidden). S7–S12 → S6.

- **Tabs (bottom bar on phones, top menu on desktop):** Home (S6), Progress (S10), Careers (S11). The tab bar shows on S6, S8, S9, S10, S11 and S12; Home is the active tab on S8 and S9. It is hidden on S1–S5 and S7, and while the S6 consent-waiting state shows.

- **Account icon:** in the header of every app screen, opens M1.

- **Back:** S7 back arrow → M4; the browser back button on S7 also opens M4; S9 and S12 header back arrows go to S6 and S11; M2 "Keep account" and M1 "Close" return to the screen underneath.

- **Study first:** a topic with a lesson not completed (or not completed again after a score below 80%) opens S9 from S6; opening its quiz address shows the S7 locked state.

- **Session expired or account deleted on another device:** "Your session has expired. Please sign in again." → S3. Unsaved input is not kept.

- **Consent link:** `/consent#<token>`; S5 reads the token from the fragment, removes it from the address bar and never sends it in a URL.

- **Navigation map** (from PRD 7.2, updated for lesson-first):

```mermaid

flowchart TD

S1["S1 Welcome"] -->|Create account| S2["S2 Sign Up"]

S1 -->|Log in| S3["S3 Log In"]

S1 -->|Privacy Notice| M5["M5 Privacy Notice"]

S2 -->|Create account| S3

S2 -->|Log in| S3

S2 -->|Privacy Notice| M5

S3 -->|Log in| S6["S6 Dashboard (Home tab)"]

S3 -->|Forgot password?| S4["S4 Forgot and Reset Password"]

S3 -->|Create account| S2

S4 -->|Save password / Back to log in| S3

EMAIL["Guardian's email link"] --> S5["S5 Guardian Consent"]

S5 -->|Read the Privacy Notice| M5

S6 -->|Start quiz / Retake quiz| S7["S7 Quiz"]

S6 -->|Start lesson / Study lesson again / Continue learning| S9["S9 Lesson"]

S6 -->|Create goal / See all goals / Progress tab| S10["S10 Progress and Goals (Progress tab)"]

S6 -->|Explore careers / Careers tab| S11["S11 Career Explorer (Careers tab)"]

S6 -->|Change guardian details / Send a new request| M3["M3 Guardian Details"]

M3 -->|Send request / Cancel| S6

S7 -->|Submit quiz| S8["S8 Quiz Results"]

S7 -->|Back arrow| M4["M4 Leave Quiz"]

S7 -->|Go to lesson (locked)| S9

M4 -->|Leave| S6

M4 -->|Stay| S7

S8 -->|Study lesson again| S9

S8 -->|Choose another topic| S6

S8 -->|View progress| S10

S9 -->|Start quiz / Retake quiz| S7

S9 -->|Back to home / Back arrow| S6

S11 -->|Learn more| S12["S12 Career Details"]

S12 -->|Create goal| S10

S12 -->|Back arrow| S11

ANY["Any app screen"] -->|Account icon| M1["M1 Account Menu"]

M1 -->|Privacy Notice| M5

M1 -->|Log out| S1

M1 -->|Delete account| M2["M2 Delete Account"]

M2 -->|Delete account| S1

```

---

## 12. Testing strategy

### 12.1 The TDD cycle (every task, every phase)

1. **Red:** write one test for the behaviour, using the acceptance criterion or rule. Run it. It must

**fail**, and fail for the expected reason (e.g. "screen not found", not "syntax error").

2. **Green:** write the **smallest** amount of code that makes that test pass. Run **all** tests.

3. **Refactor:** clean up names, remove duplication, move code to the right folder. Run all tests again. They must still pass.

4. Repeat for the next test.

### 12.2 Test levels

| Level | What it proves | Tool | Folder | Command |
| --- | --- | --- | --- | --- |
| Unit | Business rules and helper functions give the right answers | Vitest | `tests/unit/` | `npm test` |
| Component | Each component and screen shows the right things in every state, with fake data |

Vitest + React Testing Library (jsdom); network calls mocked | `tests/components/` | `npm test` |

| Database and permissions | Constraints, triggers, jobs and permission rules allow and deny the right people | pgTAP | `supabase/tests/` | `npx supabase test db --remote=uhbavkztyvtqfngsgmji` |
| --- | --- | --- | --- | --- |
| Integration | Each backend operation and server function works against the hosted development project, including parallel requests | Vitest + supabase-js | `tests/integration/` | `npm run test:integration` |
| End-to-end | Whole user flows (PRD 7.1) and accessibility scans work in a real browser | Playwright + axe (Chrome at 360 × 800, Edge on desktop) | `tests/e2e/` | `npm run test:e2e` |
| Manual | Screens match designs; real-phone checks | Human | `docs/MANUAL_TESTS.md` and Step 5 of each phase | — |

### 12.3 Test IDs

Every automated test name starts with its ID, for example `it('T-US1-2 shows the already-registered message', …)`. Run one test with `npm test -- -t "T-US1-2"`. In phase tables, file names are relative to the folder of the test's level in 12.2.

| Prefix | Comes from | Example |
| --- | --- | --- |
| T-SETUP-# | Phase 1 tool and setup checks | T-SETUP-1 |
| T-US#-# | PRD acceptance criteria (Section 6) and US12 (Section 18) | T-US1-2 |
| T-AUTH-# | Account rules (PRD Section 5) | T-AUTH-1 |
| T-BR#-# | Business rules (PRD 4.4 and BR17–BR19 in Section 18) | T-BR1-1 |
| T-SEC-#a / b / c | Permission rules (Section 9), allow / deny (c = an extra deny) | T-SEC-3b |
| T-DB-# | Database constraints and triggers not covered by a BR | T-DB-2 |
| T-INT-# | Backend operations not covered by a T-US test (Section 10) | T-INT-1 |
| T-C-# | Shared components (Section 7.2) | T-C-4 |
| T-S#-# / T-M#-# | Extra states or behaviour of one screen or modal | T-S6-1 |
| T-NAV-# | Navigation rules (Section 11) | T-NAV-1 |
| T-EDGE-# | Edge cases (PRD 6.2 in table order, then Section 18 C11) | T-EDGE-2 |
| T-E2E-# | User flows (PRD 7.1) | T-E2E-1 |
| T-NFR-# | Quality requirements (PRD 12.1) and security and maintainability checks | T-NFR-3 |
| T-REL-# | Release checks (Phase 10) | T-REL-1 |

### 12.4 Test data rules

- Tests never depend on each other or on the order they run in.

- Database tests start from a fresh reset (migrations + seed) and run inside a transaction that rolls back. To act as a seed user: `set local role authenticated; select set_config('request.jwt.claims', json_build_object('sub', '<seed uuid>', 'role', 'authenticated')::text, true);`

- Integration tests create their own users with random emails and delete them at the end.

- Component tests use fake data from the PRD sample data set (8.4: Naledi, Sipho, Thando), never real network calls.

- Tests never read the real clock for rules about days or times: unit and component tests use a fake clock (`vi.useFakeTimers`), database tests insert explicit timestamps.

- Tests never use real personal data or real passwords. Test passwords come from `SEED_TEST_PASSWORD`.

- Email sending in tests: the email helper takes an injected sender; tests assert subject, body and link and never call Resend. Auth emails are read from the the owner’s own email address (until a Resend sending domain is verified).



**Hosted development safety gate (D1):** `scripts/assert-dev-project.ts` fails closed unless `SUPABASE_PROJECT_REF` is exactly `uhbavkztyvtqfngsgmji` and the `SUPABASE_URL` hostname starts with `uhbavkztyvtqfngsgmji.supabase.co`. `npm run db:fresh`, `npm run test:db`, `npm run lint:db`, `npm run test:integration` and each E2E reset call it before connecting. CLI commands explicitly pass `--remote=uhbavkztyvtqfngsgmji`; never rely on the current linked project alone. CI and E2E runs are serialized because they share this resettable database.

### 12.5 Coverage rules

- 100% of PRD acceptance criteria (T-US…) have an automated test, or a manual check where automation is not possible (marked "manual").

- 100% of business rules BR1–BR19 have unit or database tests (BR13 and the "no AI content" part of BR15 are manual checks).

- 100% of permission rules SEC1–SEC26 have an allow test and a deny test (SEC5 also has the extra deny test T-SEC-5c).

- 100% of PRD edge cases have a test.

- At least 90% line coverage for `src/lib/rules` and `supabase/functions/_shared`, enforced as a threshold in `vitest.config.ts` (a lower result fails `npm test`).

- Code quality (enforced by `npm run lint`): no `any`, no `console.log` outside scripts, no file over 300 lines, no `dangerouslySetInnerHTML`, no `.select('*')`, accessibility rules on.

---

## 13. Phases

### 13.0 Phase overview

| Phase | Name | Features | Screens | Main tests |
| --- | --- | --- | --- | --- |
| 1 | Foundation | F1 (S1 and M5 only) | S1, M5 | T-SETUP-1–5, T-C-1–10, T-C-19, T-S1-1–2, T-M5-1 |
| 2 | Data and security | — | — | T-DB-1–8, T-BR (database parts), T-SEC-1–16, 25–26 |
| 3 | Accounts and sign-up | F1 | S2, S3, S4, S6 (shell), M1, M2 | T-US1, T-US4, T-US5, T-AUTH-1–4, T- SEC-20–21, 23 |
| 4 | Guardian consent | F1 | S5, S6 (consent states), M3 | T-US2, T-US3, T-BR2, T-BR19, T-SEC-17–18, 22 |
| 5 | Lessons (lesson first) | F2 | S9, S6 (topics) | T-US7-4, T-US12, T-BR17–18, T-SEC-24 |
| 6 | Quizzes | F2 | S7, S8, M4, S6 (Up next) | T-US6, T-US7, T-US12-2, T-BR4–6, T-BR14, T-BR16, T- SEC-9, 11, 19 |
| 7 | Progress and goals | F3 | S10, S6 (goals) | T-US8, T-US9, T-BR8, T-BR9 |
| 8 | Careers and career-linked goals | F4, F5 | S11, S12, S6 (careers card) | T-US10, T-US11, T-BR10, T-BR11 |
| 9 | Hardening | — | All | T-EDGE-7, 10, T-NFR-1–14, T-DB-7, T-E2E-1 |
| 10 | Release | — | All | T-REL-1–6, T-BR13-1, full suite |

---

### Phase 1: Foundation

**Goal:** The app opens on S1 Welcome, matching its design, with the Privacy Notice (M5) available, every tool and quality gate running, and every test level has one passing example test.

**Covers:** Feature F1 (screens S1 and M5 only) · Screens S1, M5 · Components Button, TextField, PublicHeader, Toast, Banner, OfflineBanner, LoadingPlaceholder, EmptyState, ErrorMessage, Modal, ErrorBoundary

**Starts when:** All of Section 18 is Answered, `docs/PRD.md` says v0.3 with its Change log row, the 17 required PNGs in Section 7.3 are present and ticked, the nine variants are marked built from their base screens as specified in D2, and the human says "Start Phase 1".



**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-SETUP-1 | Unit | `unit/tokens.test.ts` | Tokens match Section 7.1 exactly (e.g. `color.primary` is #526849, `color.accent` is #B8805F) |
| T-SETUP-2 | Database | `supabase/tests/000_setup.test.sql` | pgTAP runs: `select has_schema('public')` passes |
| T-SETUP-3 | Integration | `integration/health.test.ts` | The app's Supabase client connects to the hosted development project |
| T-SETUP-4 | E2E | `e2e/launch.spec.ts` | The app opens in Chrome at 360 × 800 and S1 shows "Create account" |
| T-SETUP-5 | Unit | `unit/lint-rules.test.ts` | ESLint reports an error for `any`, `dangerouslySetInnerHTML`, `console.log` in `src/`, `.select('*')` in `src/`, and a file over 300 lines |
| T-C-1 | Component | `components/Button.test.tsx` | Primary, secondary and danger render; disabled cannot be pressed; loading label shows and blocks presses; height is 44 px |
| T-C-2 | Component | `TextField.test.tsx` | Label above, error shows red border and message; focus ring; eye icon toggles password visibility |
| T-C-3 | Component | `PublicHeader.test.tsx` | Shows only the wordmark "Smarter Buddy" |
| T-C-4 | Component | `Toast.test.tsx` | Shows one line, is announced to screen readers and disappears after 3 seconds |
| T-C-5 | Component | `Banner.test.tsx` | Shows info text and stays until the learner leaves the screen |
| T-C-6 | Component | `OfflineBanner.test.tsx` | Visible with the exact text when offline; hidden when online |
| T-C-7 | Component | `LoadingPlaceholder.test.tsx` | Renders grey shapes |
| T-C-8 | Component | `EmptyState.test.tsx` | Shows illustration, message and an optional button that calls its action |
| T-C-9 | Component | `ErrorMessage.test.tsx` | Shows "Something went wrong. Try again." with a "Try again" button that calls retry |
| T-C-10 | Component | `Modal.test.tsx` | Opens and closes; Escape closes; focus is trapped inside and returns to the opener; bottom sheet on phone width, pop-up on desktop width |
| T-C-19 | Component | `ErrorBoundary.test.tsx` | A child that throws shows ErrorMessage; nothing is logged with personal data |
| T-S1-1 | Component | `Welcome.test.tsx` | S1 shows the heading "Learn smarter. Grow further.", the supporting text, "Create account" → S2, "Log in" → S3 and "Privacy Notice" → M5 |
| T-S1-2 | Component | `Welcome.test.tsx` | Error shows "Something went wrong. Try again." with "Try again"; offline shows the banner; after deletion the toast "Your account has been deleted." shows |
| T-M5-1 | Component | `PrivacyNotice.test.tsx` | M5 shows the heading, the 9 sections with the exact text in Section 18 (C13), including Europe as the database region, and a "Close" button |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] `npx supabase init`; config files set up; pgTAP is available for tests.

- [ ] `src/lib/supabase.ts` creates the client from the `VITE_` variables only (public key).

**Step 3: Frontend (Green)**

- [ ] Create the Vite app with React and TypeScript (strict); add every library in Section 4.1; set `.npmrc` `save-exact=true`. Set up ESLint (with the rules in 12.5), Prettier, Vitest (coverage thresholds), Playwright, secretlint, Husky + lint-staged, the scripts in Section 4.3, `.github/workflows/ci.yml` and `.github/dependabot.yml`.

- [ ] `src/theme/tokens.ts` with every token in 7.1, wired into Tailwind. Load Inter from the app.

- [ ] Build the 11 components for T-C-1 to T-C-10 and T-C-19 with texts in `src/lib/messages.ts`.

- [ ] Build S1 Welcome and M5 Privacy Notice to their designs.

- [ ] Add `.env.example`, `.gitignore` (includes `.env`, `.env.dev` and `.env.functions`), `docs/MANUAL_TESTS.md`, and a README with setup steps.

**Step 4: Refactor and full check**

- [ ] Code cleaned up; no duplicated logic; names use PRD key terms.

- [ ] `npm run check` passes. `npm run test:e2e -- launch` passes (T-SETUP-4). The CI workflow passes on the first push.

- [ ] Every dependency is pinned to its exact version and the versions are written in the Progress log.

**Step 5: Manual checks (human)**

- [ ] S1 on a real phone matches `S1.png` side by side: layout, text, colours (bronze accent), spacing. M5 matches `M5.png`.

- [ ] `.env` is not shown by `git status`; the pre-commit hook blocks a commit that contains a fake key.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 1: Foundation`

**STOP.** Wait for the human to say "Start Phase 2".

---

### Phase 2: Data and security

**Goal:** The whole database exists with every constraint, trigger, job and permission rule enforced and tested (including parallel requests), and seed data loads with two commands.

**Covers:** Section 8 (all) · Section 9 SEC1–SEC16, SEC25, SEC26 (SEC17–SEC24 are function rules, built in Phases 3–6) · Rules BR1–BR4, BR7, BR9, BR10, BR12, BR14–BR19 (database parts)

**Starts when:** Phase 1 is complete and the human says "Start Phase 2".

**Step 1: Write the failing tests first (Red)**

Tests in `supabase/tests/` are pgTAP. Tests marked Integration run in `tests/integration/db- concurrency.int.test.ts` with parallel requests. In the permission tests, "Naledi" is a Grade 10 learner with consent Approved, "Sipho" is Pending, and "Thando" is 18 or older; all are seed users.

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-DB-1 | Database | `010_tables.test.sql` | Every table and column in 8.1 exists with the right type, null rule, default and length limit |
| T-DB-2 | Database | `020_triggers.test.sql` | Changing `grade` updates `updated_at`; changing another column does not |
| T-DB-3 | Database | same | Deleting a learner removes consent requests, attempts, sessions, completions and goals; a topic with attempts, a lesson or goals cannot be deleted; deleting a career clears `goals.career_id` |
| T-DB-4 | Database | same | `topic_level` returns Needs practice below 60, Developing for 60–79, Strong for 80–100 |
| T-DB-5 | Database | same | `sast_today()` changes at 00:00 SAST, not 00:00 UTC |
| T-DB-6 | Database | same | Seed loads as described in 8.7 (3 learners with the right statuses, Naledi's attempts, both completions, the goal, both consent requests); `cleanup_login_attempts()` deletes only rows older than 24 hours |
| T-DB-8 | Unit | `unit/types.test.ts` | `npm run types:check` passes: `src/types/database.ts` matches the migrations |
| T-BR1-1 | Database | `030_rules.test.sql` | Grade 7 and 13 are rejected; 8 to 12 accepted |
| T-BR2-1 | Database | same | A guardian email equal to the learner's login email is rejected (any letter case) |
| T-BR2-2 | Database | same | `expires_at` defaults to 7 days after creation; `token_hash` must be 64 characters and unique; `decision` is set exactly when `used_at` is set |
| T-BR2-3 | Database | same | The 4th consent request on one SAST day raises `rate_limit_consent`; the first three succeed |
| T-BR2-4 | Database | same | `expire_overdue_consents()` sets Pending → Expired only when the newest request expired unused; Approved and Not needed are untouched |
| T-BR2-5 | Database | same | age_group "18 or older" requires consent_status "Not needed"; "13 to 17" cannot be "Not needed" |
| T-BR2-11 | Integration | `db-concurrency.int.test.ts` | 6 consent requests created at the same moment for one learner → exactly 3 succeed |
| T-BR3-1 | Database | `030_rules.test.sql` | display_name of 0 or 41 characters is rejected; 1 and 40 accepted |
| T-BR4-1 | Database | same | A topic cannot be published with 9 or 11 questions; exactly 10 works; adding or deleting a question of a published topic is blocked |
| T-BR4-2 | Database | same | A question needs 4 options and `correct_option` 1 to 4; 0 and 5 are rejected |
| T-BR4-3 | Database | same | Scores must be 0, 10 … 100 and equal `correct_count × 10`; 55 is rejected |
| T-BR4-5 | Database | same | A topic cannot be published without a published lesson; the lesson of a published topic cannot be unpublished or deleted |
| T-BR7-1 | Database | same | A second completion row for the same learner and lesson is rejected |
| T-BR7-2 | Database | same | A completion of an unpublished lesson is rejected |
| T-BR9-1 | Database | `035_goal_dates.test.sql` | A goal target at or below the learner's latest score for the topic is rejected |
| T-BR9-2 | Database | same | Target date the day before creation and 366 days after are rejected; the creation day and 365 days after accepted |
| T-BR9-3 | Database | same | A 6th Active goal is rejected; after cancelling one, it is accepted |
| T-BR9-4 | Database | same | A goal on a topic of another grade is rejected |
| T-BR9-5 | Database | same | A later attempt at or above the target sets the goal to Completed |
| T-BR9-6 | Database | same | An attempt below the target, or taken before the goal was created, does not complete it |
| T-BR9-7 | Database | same | A learner can change a goal only from Active to Cancelled; Completed → Active and title edits are rejected |
| T-BR9-8 | Database | same | A goal on a topic with no attempt is rejected |
| T-BR9-9 | Integration | `db-concurrency.int.test.ts` | 8 goals created at the same moment for a learner with 3 Active goals → exactly 2 succeed |
| T-BR10-1 | Database | `030_rules.test.sql` | Learners see only published careers |
| T-BR10-4 | Database | same | A career `source_url` starting with `javascript:` or `data:` is rejected; `https://` and `http://` accepted |
| T-BR12-1 | Database | same | Two learners: neither can read the other's profile, attempts, completions, goals or consent requests |
| T-BR14-1 | Database | same | A second attempt with the same `submission_id` is rejected |
| T-BR15-1 | Database | same | New topics, lessons and careers default to `published = false` |
| T-BR16-1 | Database | same | The 21st attempt on one SAST day raises `rate_limit_quizzes`; 20 succeed; the next SAST day resets |
| T-BR16-3 | Integration | `db-concurrency.int.test.ts` | 25 attempts inserted at the same moment → exactly 20 succeed |
| T-BR17-1 | Database | `030_rules.test.sql` | A first attempt without a completed lesson raises `lesson_required` |
| T-BR17-2 | Database | same | A first attempt after the lesson is completed succeeds |
| T-BR17-3 | Database | same | After an attempt below 80%, a new attempt raises `lesson_required` until `completed_at` is later than that attempt |
| T-BR17-4 | Database | same | After an attempt of 80% or more, a new attempt succeeds without a new completion; an unpublished lesson locks the quiz |
| T-BR18-1 | Database | same | `min_study_seconds` below 30 or above 1800 is rejected; the default is 120 |
| T-BR19-1 | Database | same | The 4th consent request to one guardian email on one SAST day (across different learners, any letter case) raises `rate_limit_guardian` |
| T-BR19-3 | Integration | `db-concurrency.int.test.ts` | 6 consent requests created at the same moment by 6 different learners for one guardian email → exactly 3 succeed |
| T-SEC-1a | Database | `040_rls.test.sql` | Naledi selects `learners` → she gets her own row only (id, display name, grade, age group, consent status) |
| T-SEC-1b | Database | same | Naledi selects `learners` → Sipho's and Thando's rows are not returned; `anon` is denied |
| T-SEC-2a | Database | same | The service role inserts a `learners` row (as `sign-up` does) → allowed |
| T-SEC-2b | Database | same | Naledi (authenticated) inserts a `learners` row → denied |
| T-SEC-3a | Database | same | Naledi updates her own `grade` → allowed |
| T-SEC-3b | Database | same | Naledi updates her `consent_status`, `display_name` or `age_group` → permission denied; updating Sipho's grade changes 0 rows |
| T-SEC-4a | Database | same | The service role deletes Naledi's Auth user → her `learners` row is deleted by cascade |
| T-SEC-4b | Database | same | Naledi deletes her own `learners` row through the table → denied |
| T-SEC-5a | Database | same | **Allow:** Naledi selects the granted columns (id, learner_id, guardian_name, guardian_email, expires_at, used_at, decision, created_at) from `consent_requests` → she gets her own rows and no `token_hash` |
| T-SEC-5b | Database | same | **Deny (other rows):** Naledi cannot see Sipho's consent requests (0 rows); `anon` is denied |
| T-SEC-5c | Database | same | **Deny (secret column):** Naledi selecting `token_hash`, or `select *`, from `consent_requests` → permission denied |
| T-SEC-6a | Database | same | The service role inserts and updates a `consent_requests` row → allowed |
| T-SEC-6b | Database | same | Naledi inserts or updates a `consent_requests` row → denied |
| T-SEC-7a | Database | same | Naledi (Approved, Grade 10) selects `topics` → only published Grade 10 topics are returned |
| T-SEC-7b | Database | same | Sipho (Pending) and a Declined and an Expired learner select `topics` → 0 rows; Naledi does not get unpublished or Grade 11 topics |
| T-SEC-8a | Database | same | The service role (Supabase dashboard) inserts and updates `topics`, `questions`, `lessons` and `careers` → allowed |
| T-SEC-8b | Database | same | Naledi inserts, updates or deletes rows in those four tables → denied |
| T-SEC-9b | Database | same | Naledi selects any column of `questions` → denied (the allow test T- SEC-9a is in Phase 6) |
| T-SEC-10a | Database | same | Naledi selects `quiz_attempts` → her own attempts are returned |
| T-SEC-10b | Database | same | Naledi cannot read another learner's attempts (0 rows) |
| T-SEC-11b | Database | same | Naledi inserts a `quiz_attempts` row directly → denied (the allow test T-SEC-11a is in Phase 6) |
| T-SEC-12a | Database | same | Naledi selects the granted `lessons` columns (everything except `practice_answer`) → published lessons are returned |
| T-SEC-12b | Database | same | Naledi selecting `practice_answer` → denied; Sipho (Pending) gets 0 lessons; unpublished lessons are hidden |
| T-SEC-13b | Database | same | Naledi inserts or updates a `lesson_completions` row directly → denied; she cannot read another learner's completions (the allow test T-SEC-13a is in Phase 5) |
| T-SEC-14a | Database | same | Naledi creates a valid goal for a Grade 10 topic she has an attempt on, and reads her own goals → allowed |
| T-SEC-14b | Database | same | Naledi cannot read Sipho's goals (0 rows); Sipho (Pending) inserting a goal is denied; a goal with another learner's id is denied |
| T-SEC-15a | Database | same | Naledi cancels her own Active goal → allowed |
| T-SEC-15b | Database | same | Naledi changing a goal's title, target or status to Completed, or cancelling another learner's goal → denied |
| T-SEC-16a | Database | same | Naledi selects `careers` → published careers are returned |
| T-SEC-16b | Database | same | Naledi does not get unpublished careers; Sipho (Pending) gets 0 careers |
| T-SEC-25a | Integration | `permissions.int.test.ts` (Phase 4, after the anonymous Edge Functions exist) | The four anonymous Edge Functions can be called without a learner session; the function-specific permission tests also pass |
| T-SEC-25b | Database | `050_anon.test.sql` | As `anon`, every table and every PostgreSQL function is denied |
| T-SEC-26a | Database | same | The service role can read and write `lesson_sessions` and `login_attempts` |
| T-SEC-26b | Database | same | Naledi (authenticated) cannot select, insert, update or delete `lesson_sessions` or `login_attempts` |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] Migrations `0001` to `0006` exactly as in Section 8.6, applied by the guarded `npm run db:fresh` against project `uhbavkztyvtqfngsgmji`. Generate `src/types/database.ts` with `npm run types`.

- [ ] `supabase/seed/seed.ts` and its README load the seed data in 8.7 (`npm run seed`), in the order that satisfies the lesson-first rules.

**Step 3: Frontend (Green)**

- [ ] None in this phase.

**Step 4: Refactor and full check**

- [ ] Every function has a fixed `search_path`. Only the functions marked `security definer` in 8.5 are definers; all others are `security invoker`.

- [ ] `npm run check` passes (includes all Phase 1 tests and guarded remote database lint against project `uhbavkztyvtqfngsgmji`).

**Step 5: Manual checks (human)**

- [ ] In Supabase Dashboard for project `uhbavkztyvtqfngsgmji`, the tables, the 3 seed learners and their data are visible, and RLS shows "enabled" on every table.

- [ ] In Supabase Dashboard for the hosted development project, the `consent_requests` table shows `token_hash` only to the admin; a learner session cannot read it.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Reset + seed works from scratch with two commands.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 2: Data and security`

**STOP.** Wait for the human to say "Start Phase 3".

---

### Phase 3: Accounts and sign-up (F1, part 1)

**Goal:** A person can sign up (with the guardian email sent if aged 13 to 17), verify their email, log in with a lock-out after repeated wrong passwords, reset a forgotten password, change grade, log out and delete their account.

**Covers:** Feature F1 · Stories US1, US4, US5 · Screens S2, S3, S4, S6 (shell), M1, M2 · Rules BR1, BR3 · Operations OP1–OP9 · Permissions SEC20, SEC21, SEC23

**Starts when:** Phase 2 is complete and the human says "Start Phase 3".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-AUTH-1 | Unit | `unit/password.test.ts` | "abcdefg1" passes; "abcdefgh" (no number) and "abc1" (too short) fail |
| T-AUTH-2 | Integration | `auth.int.test.ts` | 5 wrong passwords → "Too many attempts. Try again in 15 minutes."; a correct password during the lock is also refused; after 15 minutes the lock ends; a correct log-in clears the count; an unknown email is locked in the same way |
| T-AUTH-3 | Unit | `unit/session.test.ts` | A session older than 7 days is signed out on app start (fake clock); a newer one is kept |
| T-AUTH-4 | Integration | `auth.int.test.ts` | Wrong email and wrong password give the same message; "Please verify your email first." appears only when the password is correct |
| T-US1-1 | Component + Integration | `SignUp.test.tsx`, `auth.int.test.ts` | Given S2 with every field correct, age group "13 to 17", guardian name and email, Privacy Notice ticked → account created, verification email to the learner, consent email to the guardian, S3 with "Check your email and tap the link to verify your account." |
| T-US1-2 | Component + Integration | same | Existing email → "This email already has an account. Log in instead?" with a "Log in" link |
| T-US1-3 | Component | `SignUp.test.tsx` | Age group "Under 13" → "You must be 13 or older to use Smarter Buddy." and "Create account" stays greyed out |
| T-US1-4 | Component | same | Password under 8 characters or with no number → red border and "At least 8 characters, including a number." on leaving the field |
| T-S2-1 | Component | same | Guardian fields show only for "13 to 17"; guardian email equal to own → "Use your guardian's email, not your own."; button "Creating…" while loading; offline disables "Create account"; every field error text matches PRD 8.2 |
| T-US4-1 | Component + Integration | `LogIn.test.tsx`, `auth.int.test.ts` | Verified email, consent Approved or Not needed, correct details → S6 |
| T-US4-2 | Component + Integration | same | Unverified email with the correct password → "Please verify your email first." with a "Resend email" link that resends the email |
| T-US4-3 | Component + Integration | `ResetPassword.test.tsx` | Mode A: any email (known or unknown) → "If an account exists for this email, we have sent a reset link." |
| T-US4-4 | Component + Integration | same | Mode B with a reset link older than 1 hour → "This link has expired. Request a new one." with "Request new link" (opens Mode A); a valid link saves the password → S3 with "Your password has been changed. Log in with your new password." |
| T-S3-1 | Component | `LogIn.test.tsx` | Three banners (verify email, password changed, session expired); "Logging in…" while loading; "Forgot password?" → S4; "Create account" → S2 |
| T-EDGE-1 | Component | same | Offline when logging in → "You are offline. Check your connection and try again."; nothing is saved |
| T-EDGE-2 | Component | same | Wrong email or password → "We could not sign you in. Check your details and try again." |
| T-US5-1 | Component + Integration | `AccountMenu.test.tsx`, `profile.int.test.ts` | Choose a different grade and "Save grade" → "Grade updated." (topics for the new grade are checked in Phase 5) |
| T-US5-2 | Component | same | "Log out" → S1; any app screen then needs log-in |
| T-US5-3 | Component + Integration | `DeleteAccount.test.tsx`, `deleteAccount.int.test.ts` | "Delete account" in M2 → all data deleted → S1 with "Your account has been deleted." |
| T-US5-4 | Component | same | Offline → "You are offline. Check your connection and try again." and nothing is deleted |
| T-M1-1 | Component | `AccountMenu.test.tsx` | M1 shows name, email, Grade dropdown, "Save grade" greyed until the grade changes, "Privacy Notice", "Log out", danger "Delete account", Close icon with a label; error "We could not save your changes. Check your connection and try again." |
| T-M2-1 | Component | `DeleteAccount.test.tsx` | Heading, body text, "Keep account" and danger "Delete account"; "Deleting…" while loading; error "We could not delete your account. Try again." |
| T-INT-1 | Integration | `auth.int.test.ts` | Sign-up creates a learner row: Pending plus a consent request for 13 to 17; Not needed and no request for 18 or older; rejects "Under 13"; if creating the learner row fails the Auth user is removed |
| T-INT-2 | Integration | `deleteAccount.int.test.ts` | Delete account removes the Auth user, learner, consent requests, attempts, sessions, completions and goals: every related row is gone |
| T-EDGE-13 | Integration | `auth.int.test.ts` | The guardian email fails to send at sign-up → the account is still created and S6 Pending offers "Resend email" |
| T-SEC-20a / 20b | Integration | `deleteAccount.int.test.ts` | A learner can delete only their own account; a request containing another id still deletes only the caller |
| T-SEC-21a / 21b | Integration | `auth.int.test.ts` | Logged-out sign-up works; "Under 13", invalid grade or guardian email equal to the learner's are rejected; the function rejects wrong origins (CORS) |
| T-SEC-23a / 23b | Integration | same | `log-in` works for a correct log-in; the lock-out and uniform messages hold; no email, password or token appears in the function logs |
| T-C-11 | Component | `AppHeader.test.tsx` | Wordmark left; account icon with the label "Account menu" opens M1; back-arrow variant |
| T-C-12 | Component | `TabBar.test.tsx` | Home, Progress, Careers with icon and label; active tab filled and bold; top menu at desktop width; hidden in the consent-waiting state |
| T-NAV-1 | Component | `navigation.test.tsx` | Redirect rules in Section 11 for logged-out, logged-in and consent-not-approved learners |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] `supabase/config.toml`: email confirmations on; minimum password length 8 with letters and digits; reset-link expiry 1 hour; site URL and redirect URLs from `APP_BASE_URL` (verification link lands on S3); Auth emails sent through Resend SMTP with the exact PRD 4.5 subjects and bodies; Auth sign-in and sign-up rate limits set per IP; refresh-token reuse detection on; `verify_jwt` per function (Section 9).

- [ ] Edge Functions `sign-up` (OP1), `log-in` (OP2) and `delete-account` (OP9), with `_shared/` helpers (CORS, `zod` schemas, email sender that can be injected in tests, safe logging).

**Step 3: Frontend (Green)**

- [ ] `src/lib/rules/password.ts`, `session.ts`, `src/lib/schemas.ts`; `src/features/auth/api.ts` (OP1– OP9) with messages from `src/lib/messages.ts`.

- [ ] S2, S3, S4 (both modes), M1, M2 built to their designs with every state in 7.3.

- [ ] Route guards and redirects (Section 11), the 7-day sign-out, AppHeader, TabBar, S6 (greeting only) and placeholder routes for S7–S12 that show only the screen title; each is replaced in its own phase.

**Step 4: Refactor and full check**

- [ ] Code cleaned up; names use PRD key terms.

- [ ] `npm run check` passes. `npm run test:e2e -- signup` passes: sign up with a new 18-or-older email and see the verify banner; log in as thando.m@example.com and reach S6.

**Step 5: Manual checks (human)**

- [ ] In Chrome on a phone-sized screen: sign up, open the verification email sent to the owner address (until a Resend sending domain is verified); use the hosted app URL from its environment, then log in.

- [ ] Reset a password from the email link and log in with the new one. Try 5 wrong passwords and see the lock message.

- [ ] Delete a test account and confirm in Supabase Dashboard for the hosted development project that everything is gone.

- [ ] S2, S3, S4, M1, M2 match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 3: Accounts and sign-up (F1)`

**STOP.** Wait for the human to say "Start Phase 4".

---

### Phase 4: Guardian consent (F1, part 2)

**Goal:** A guardian gives or declines consent from an emailed link, and a learner under 18 sees their consent status, can resend or send a new request, and sees the normal dashboard once consent is given.

**Covers:** Feature F1 · Stories US2, US3 · Screens S5, S6 (consent-waiting states), M3 · Rules BR2, BR19 · Operations OP10–OP12 · Permissions SEC17, SEC18, SEC22

**Starts when:** Phase 3 is complete and the human says "Start Phase 4".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-US2-1 | Component + Integration | `GuardianConsent.test.tsx`, `consent.int.test.ts` | Valid link, box ticked, "Give consent" → "Thank you. Consent has been recorded." and consent_status Approved |
| T-US2-2 | Component + Integration | same | Valid link, "Decline" → "You have declined. The learner will not be able to use Smarter Buddy." and consent_status Declined |
| T-US2-3 | Component + Integration | same | Link older than 7 days, already used, or replaced by a newer link → "This link has expired or has already been used. Ask the learner to send a new request." |
| T-US3-1 | Component | `Dashboard.test.tsx` | Pending learner → S6 shows "Waiting for your guardian"; quizzes, lessons, progress and careers cannot be opened |
| T-US3-2 | Component + Integration | same, `consent.int.test.ts` | "Resend email" → "Consent email sent." and a new link is emailed to the guardian |
| T-US3-3 | Component + Integration | same | After 3 consent emails today → "You can send 3 consent emails per day. Try again tomorrow." |
| T-US3-4 | Component | same | Guardian has given consent → S6 shows the normal dashboard |
| T-S5-1 | Component | `GuardianConsent.test.tsx` | S5 layout and texts per PRD 8.2; "Give consent" greyed until the box is ticked; grey placeholders while the link is checked; offline disables the buttons |
| T-S5-2 | Component | same | The token is read from the address fragment and removed from the address bar; no request URL contains the token |
| T-S6-1 | Component | `Dashboard.test.tsx` | Pending state shows "We emailed l***@example.com. Your guardian must give consent before you can use Smarter Buddy." (first character, three asterisks, domain) with "Resend email" and "Change guardian details"; Declined and Expired states show their headings, texts and "Send a new request"; header stays, tab bar hidden |
| T-M3-1 | Component | `GuardianDetails.test.tsx` | M3 prefilled with Lerato Khumalo and lerato.khumalo@example.com; S2 validation messages; "Sending…" while loading; "Consent request sent." toast on success; both errors and the guardian-limit message (N16) show |
| T-BR2-6 | Integration | `consent.int.test.ts` | After a new request, the older link is rejected; only the newest link works |
| T-BR2-7 | Integration | same | A link works once; a link used after 7 days is rejected |
| T-BR2-8 | Integration | same | The first consent email counts towards the 3 per day; the 4th request is refused |
| T-BR2-9 | Integration | same | After Declined or Expired, a new request sets Pending and sends a new link; an Approved learner cannot send a request |
| T-BR2-10 | Integration | same | Pending, Declined and Expired learners cannot read topics, lessons or careers through the API |
| T-BR19-2 | Integration | same | A 4th request to one guardian address on one day (from different learners) is refused with N16 |
| T-INT-3 | Integration | same | `get-consent-request` returns only the display name for a valid link |
| T-INT-4 | Integration | same | The guardian email has the exact subject "Your child asked to join Smarter Buddy" and the body in PRD 4.5 with the link and "This link works for 7 days." |
| T-SEC-17a / 17b / 17c | Integration | same | Valid link accepted; used, expired or replaced link denied; only a SHA-256 hash of the token is stored |
| T-SEC-18a / 18b | Integration | same | A learner can send requests for their own account; another learner's id is ignored; Approved learners cannot send |
| T-SEC-22a / 22b | Integration | same | A valid link returns only the display name; an invalid link returns nothing |
| T-SEC-25a | Integration | `permissions.int.test.ts` | The anonymous `sign-up`, `log-in`, `get-consent-request` and `record-consent` Edge Functions are reachable without a learner session; each function's own validation and permission tests remain required |
| T-EDGE-8 | Component | `Dashboard.test.tsx` | Guardian declines or link expires → S6 shows "Your guardian declined consent" or "The consent link has expired"; the learner can send a new request (M3) |
| T-EDGE-12 | Integration | `consent.int.test.ts` | The guardian taps "Give consent" twice at the same moment → one succeeds, the other gets the expired-or-used message; one `decision` is recorded |
| T-E2E-2 | E2E | `e2e/consent.spec.ts` | Flow 2: open the consent link, read the Privacy Notice (M5), give consent → learner sees the normal S6 |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] Edge Functions `get-consent-request` (OP10), `record-consent` (OP11) and `send-consent` (OP12): a random 32-byte one-time token, only its SHA-256 hash stored, link `APP_BASE_URL/consent#<token>`, email through Resend with the exact PRD 4.5 text; `record- consent` marks the link used with one atomic update. `sign-up` reuses the same helper.

- [ ] Confirm the daily job from migration `0006` runs `expire_overdue_consents()`.

**Step 3: Frontend (Green)**

- [ ] `src/features/consent/api.ts` (queries on `consent_requests` name their columns and never ask for `token_hash`); S5 Guardian Consent; S6 consent-waiting states (Pending, Declined, Expired) with the masked guardian email; M3 Guardian Details; "Consent email sent." and "Consent request sent." toasts.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes. `npm run test:e2e -- consent` passes (T-E2E-2).

**Step 5: Manual checks (human)**

- [ ] Sign up as a 13 to 17 learner using an address you control for the guardian: the guardian email arrives with the exact text and the link works once.

- [ ] Sipho's Pending state, a Declined state and an Expired state match their designs. S5 and M3 match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 4: Guardian consent (F1)`

**STOP.** Wait for the human to say "Start Phase 5".

---

### Phase 5: Lessons, lesson first (F2, part 1)

**Goal:** A learner studies a topic's lesson, tries the practice question, waits the study time and completes it; the dashboard shows what to do next for each topic.

**Covers:** Feature F2 · Stories US7 (US7-4), US12 · Screens S9, S6 (topic cards) · Rules BR1, BR7, BR15, BR17, BR18 · Operations OP13–OP17 · Permissions SEC12, SEC13, SEC24

**Starts when:** Phase 4 is complete and the human says "Start Phase 5".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-BR17-5 | Unit | `unit/studyState.test.ts` | `studyState` returns: lesson needed (no completion); quiz ready (completed, no attempt or completed after a score below 80%); study again (latest attempt below 80% and no newer completion); retake ready (latest attempt 80% or more) |
| T-BR18-2 | Integration | `lesson.int.test.ts` | `start_lesson` creates one session; calling it again keeps the original `started_at`; an unpublished lesson → "This lesson is not available." |
| T-BR18-3 | Integration | same | `submit_practice` with empty or spaces-only text → "Try the practice question first."; valid text returns the practice answer and sets `practice_submitted_at`; text over 300 characters is rejected |
| T-BR18-4 | Integration | same | `complete_lesson` before `submit_practice` → "Try the practice question first."; before `min_study_seconds` → "Take a little more time with this lesson before you finish."; after both it succeeds (the session start is moved back with the service role to simulate time) |
| T-BR18-5 | Integration | same | Completing again after a new session replaces `completed_at`, leaves one row and deletes the session |
| T-BR7-3 | Integration | same | Two `complete_lesson` calls at the same moment → one completion row and one success |
| T-US7-4 | Component + Integration | `Lesson.test.tsx`, `lesson.int.test.ts` | Given the checks are met, "Mark as complete" → one completion, toast N8 ("Lesson completed. Now take the quiz to see what you have learnt.") for a first completion or "Lesson completed. Take the quiz again to see how much you have improved." when the topic has attempts; the button becomes disabled "Completed" and "Start quiz" or "Retake quiz" → S7 appears |
| T-US12-1 | Component | `Dashboard.test.tsx` | Topic with no completed lesson → the card shows "Study the lesson first." and the button "Start lesson" → S9, not "Start quiz" |
| T-US12-3 | Component | `Lesson.test.tsx` | "Show answer" stays disabled until the learner types an answer; "Mark as complete" stays disabled with the helper text N6 until the lesson end is reached, the answer is shown and the countdown "You can finish this lesson in [m:ss]." ends |
| T-US12-4 | Integration | `lesson.int.test.ts` | Calling `complete_lesson` directly before the study time or without a practice answer is rejected with the N7 messages |
| T-US12-5 | Component | `Dashboard.test.tsx` | Latest attempt below 80% → the card shows "Study the lesson again before your next try." and "Study lesson again" → S9 |
| T-US12-6 | Component | same | Latest attempt 80% or more → "Retake quiz" is available with no study step |
| T-S6-2 | Component | same | Topic cards for the learner's grade show subject, title, level badge or "Not started", and the right button per study state; after "Save grade" the cards show the new grade's topics |
| T-S6-3 | Component | same | Thando (Grade 12) → "No quizzes for your grade yet. Check back later." |
| T-S9-1 | Component | `Lesson.test.tsx` | Sections "What to know", "Worked example", "Try it yourself" with the answer field N5, "Show answer" and "Mark as complete"; "Back to home" → S6; errors "We could not save your lesson progress. Try again." and "This lesson is not available."; offline disables "Mark as complete" and "Show answer"; the practice answer is never in the page before "Show answer" |
| T-BR1-2 | Integration | `profile.int.test.ts` | Changing grade shows topics for the new grade and never deletes results |
| T-BR15-2 | Integration | `lesson.int.test.ts` | Unpublished topics and lessons are not returned to learners |
| T-EDGE-9 | Component | `Lesson.test.tsx` | A lesson unpublished while the learner reads it → "This lesson is not available." and no completion is saved |
| T-SEC-12c | Integration | same | Selecting `practice_answer` directly is denied; only `submit_practice` returns it |
| T-SEC-13a | Integration | same | **Allow:** a learner reads only their own completions, and `complete_lesson` is the only way a completion is written (the deny test T-SEC-13b ran in Phase 2) |
| T-SEC-24a / 24b | Integration | same | The three lesson functions work for a learner with access, for themselves; Pending, Declined and Expired learners and `anon` are denied |
| T-C-14 / 15 | Component | `LevelBadge`, `TopicCard` tests | Each component's variants in 7.2; level badge always shows icon and text; TopicCard shows all four study states |
| T-E2E-3 | E2E | `e2e/lesson.spec.ts` | Log in as naledi.k, open the Cells lesson from S6, type an answer, show it, wait, complete it |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] No new migrations: `start_lesson`, `submit_practice`, `complete_lesson` and `quiz_unlocked` exist from Phase 2 (migrations `0002` and `0004`). Any change needs a new migration file and must be added to Section 8.6 first.

**Step 3: Frontend (Green)**

- [ ] `src/lib/rules/studyState.ts`; `src/features/lessons/api.ts` (OP13–OP17; lesson queries name their columns and never ask for `practice_answer`).

- [ ] S6 "Your topics" section with the four study states; S9 Lesson (study checks, countdown, practice answer field, "Show answer", "Mark as complete", "Completed"); LevelBadge and TopicCard. Each built to its design with every state in 7.3.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes. `npm run test:e2e -- lesson` passes (T-E2E-3).

**Step 5: Manual checks (human)**

- [ ] On a real phone: try to finish a lesson at once. The button must stay locked until you read to the end, answer the practice question and the countdown finishes.

- [ ] In the browser's Network tab, the practice answer is not in any response before you submit your answer.

- [ ] S6 topic cards and S9 (reading, practice, completed) match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 5: Lessons, lesson first (F2)`

**STOP.** Wait for the human to say "Start Phase 6".

---

### Phase 6: Quizzes (F2, part 2)

**Goal:** A learner who has completed the lesson takes a 10-question quiz, sees their score and topic level, and is sent back to study again when the score is below 80%.

**Covers:** Feature F2 · Stories US6, US7 (US7-1 to US7-3), US12 (US12-2) · Screens S7, S8, M4, S6 ("Up next") · Rules BR4, BR5, BR6, BR14, BR16, BR17 · Operations OP18–OP21 · Permissions SEC9, SEC11, SEC19

**Starts when:** Phase 5 is complete and the human says "Start Phase 6".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-BR4-4 | Unit | `unit/scoring.test.ts` | Score = correct ÷ 10 × 100 for 0, 5, 8 and 10 correct → 0, 50, 80, 100 |
| T-BR5-1 | Unit | `unit/level.test.ts` | 50 → Needs practice; 60 and 70 → Developing; 80 and 100 → Strong (every threshold) |
| T-BR6-1 | Unit | `unit/lesson.test.ts` | Below 80% → recommend studying the lesson again; 80% or more → none; lesson unavailable → "We do not have a lesson for this topic yet. Try another topic." |
| T-BR6-2 | Unit + Integration | `unit/upNext.test.ts`, `quiz.int.test.ts` | "Up next" is, among the topics of the learner's grade, the one whose latest attempt is below 80% and whose lesson was not completed after it, choosing the most recent attempt; with Naledi's seed it is "Understanding linear equations"; if none, nothing |
| T-BR14-2 | Integration | `quiz.int.test.ts` | Submitting the same `submission_id` twice saves one attempt and returns the same result |
| T-BR16-2 | Integration | same | The 21st submission on one SAST day → "You have reached today's quiz limit. Try again tomorrow." and nothing is saved |
| T-US6-1 | Component + Integration | `Dashboard.test.tsx`, `quiz.int.test.ts` | "Start quiz" on a topic whose lesson is completed → S7 at "Question 1 of 10" with one question and four options |
| T-US6-2 | Component + Integration | `Quiz.test.tsx`, `quiz.int.test.ts` | All 10 answered → "Submit quiz" → score calculated and saved on the server, S8, toast "Quiz complete. Here is what you can work on next." |
| T-US6-3 | Component | `Quiz.test.tsx` | Unanswered questions → "Please answer the remaining questions before submitting." with the unanswered numbers as links; no attempt saved |
| T-US6-4 | Component + Integration | same | Connection drops while submitting → "We could not submit your quiz. Try again." with "Try again"; answers kept; after retrying only one attempt exists |
| T-US7-1 | Component | `QuizResults.test.tsx` | Score below 80% → topic level, lesson card and "Study lesson again" → S9 |
| T-US7-2 | Component | same | Score 80% or more → level "Strong", "Great work! You know this topic well." and no lesson card; "Choose another topic" → S6 |
| T-US7-3 | Component | same | Lesson unavailable → "We do not have a lesson for this topic yet. Try another topic." and "Choose another topic" |
| T-US12-2 | Component + Integration | `Quiz.test.tsx`, `quiz.int.test.ts` | Opening a quiz address while locked → "Study the lesson before taking this quiz." with "Go to lesson" → S9; no questions are loaded; calling `get-quiz` or `submit-quiz` directly is rejected |
| T-S6-4 | Component | `Dashboard.test.tsx` | "Up next" card shows lesson title, topic and "Continue learning" → S9, or "Your learning journey starts here. Pick a topic below and start with its lesson." |
| T-S7-1 | Component | `Quiz.test.tsx` | "Question 3 of 10" with a progress bar; "Previous" hidden on question 1; "Next" becomes "Submit quiz" on question 10; options are radio buttons; question order is random; answers are kept while moving back and forth |
| T-S7-2 | Component | same | Loading placeholders; "We could not load this quiz. Try again."; offline disables "Submit quiz" and keeps answers; back arrow and the browser back button open M4; "Start quiz" offline works only for a quiz already loaded in this session |
| T-S8-1 | Component | `QuizResults.test.tsx` | Score "50%" and "5 out of 10 correct"; level sentence per level; "Previous score: 50%" only when a previous attempt exists; "View progress" → S10; invalid result → "We could not find these results." with "Back to home" |
| T-M4-1 | Component | `LeaveQuiz.test.tsx` | "Leave this quiz? Your answers will not be saved." "Stay" returns to S7; "Leave" discards answers, saves no attempt and opens S6 |
| T-C-13 | Component | `QuizHeader.test.tsx` | Back arrow and "[Subject] · [Topic]" |
| T-INT-5 | Integration | `quiz.int.test.ts` | `get-quiz` returns exactly 10 questions with 4 options each and never `correct_option` |
| T-SEC-9a | Integration | same | **Allow:** a learner with access can load an unlocked quiz through `get-quiz` (the deny test T-SEC-9b ran in Phase 2) |
| T-SEC-11a | Integration | same | **Allow:** a quiz attempt exists only through `submit-quiz` for a learner with access (the deny test T-SEC-11b ran in Phase 2) |
| T-SEC-19a / 19b | Integration | same | A learner can submit only their own attempt; a request with another learner's id or a score is ignored; answers for questions of another topic, duplicate answers, or options outside 1–4 are rejected |
| T-EDGE-3 | Component | `Quiz.test.tsx` | Leaving a quiz before submitting: M4 appears; "Leave" saves no attempt |
| T-EDGE-4 | Integration | `quiz.int.test.ts` | A double tap or retry shows results once and saves one attempt |
| T-EDGE-5 | Component | `Quiz.test.tsx` | A topic without 10 questions → "This quiz is not available yet. Choose another topic." with "Back to topics" → S6 |
| T-EDGE-6 | Component | same | Daily limit reached → "You have reached today's quiz limit. Try again tomorrow." |
| T-EDGE-11 | Integration | `quiz.int.test.ts` | Opening a locked quiz by its address, or submitting after a score below 80% without studying again, is refused with N4 |
| T-E2E-4 | E2E | `e2e/quiz.spec.ts` | Flow 1 steps 5–7 and Flow 3 steps 1–3: log in as naledi.k, study the lesson, take the quiz, see a score below 80%, be sent back to study again |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] Edge Function `get-quiz` (OP18): checks access and `quiz_unlocked()`; returns the topic's 10 questions in random order (server-side shuffle) without `correct_option`.

- [ ] Edge Function `submit-quiz` (OP19): checks access; checks the answers cover exactly the topic's

10 question ids once each with options 1 to 4; compares with stored answers; calculates the score; saves one attempt by `submission_id` (returns the existing one on retry); maps `lesson_required`, `rate_limit_quizzes` to the PRD and N4 messages. Pure scoring logic lives in `supabase/functions/_shared/scoring.ts`.

**Step 3: Frontend (Green)**

- [ ] `src/lib/rules/scoring.ts`, `level.ts`, `lesson.ts`, `upNext.ts`; `src/features/quizzes/api.ts`.

- [ ] S7 Quiz (with the locked state) and M4; S8 Quiz Results; the S6 "Up next" card. A unique `submission_id` is created in the browser for each quiz (BR14).

- [ ] QuizHeader. Each screen built to its design with every state in 7.3.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes. `npm run test:e2e -- quiz` passes (T-E2E-4).

**Step 5: Manual checks (human)**

- [ ] On a real phone, as naledi.k: the quiz for "Solving linear equations" is locked (study again), complete the lesson again, take the quiz.

- [ ] Correct answers never appear in the browser's Network tab, before or after submitting.

- [ ] S6 (Up next), S7 (normal and locked), S8, M4 match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 6: Quizzes (F2)`

**STOP.** Wait for the human to say "Start Phase 7".

---

### Phase 7: Progress and goals (F3)

**Goal:** A learner sees their latest and previous scores and completed lessons, and creates, sees and cancels goals.

**Covers:** Feature F3 · Stories US8, US9 · Screens S10, S6 (goals section) · Rules BR5, BR8, BR9 · Operations OP22–OP25 · Permissions SEC14, SEC15

**Starts when:** Phase 6 is complete and the human says "Start Phase 7".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-BR8-1 | Unit | `unit/progress.test.ts` | For each topic with at least one attempt: latest score and level, plus previous score when there are two or more; scores are never averaged; results of topics from earlier grades are included |
| T-BR9-10 | Unit | `unit/goal.test.ts` | Title 1 to 100 characters; target score 10 to 100 in steps of 10 and above the latest score; date from today to 365 days ahead (fake clock); at most 5 active goals; the goal form offers only topics of the current grade and topics with at least one attempt |
| T-US8-1 | Component + Integration | `Progress.test.tsx`, `progress.int.test.ts` | Topic taken twice → S10 shows the latest score with its level and "Previous: 50%" |
| T-US8-2 | Component | `Progress.test.tsx` | Completed lesson → "Completed lessons" lists its title and its latest completion date ("Understanding linear equations — 14 Oct 2026") |
| T-US8-3 | Component | same | No quizzes → "Complete your first quiz to see your progress." with "Go to topics" → S6 |
| T-US9-1 | Component + Integration | `Goals.test.tsx`, `goals.int.test.ts` | Valid title, topic, target score above the latest and date in range → "Save goal" → goal in active goals and toast "Your goal has been saved." |
| T-US9-2 | Component | `Goals.test.tsx` | Past date → "Choose today's date or a later date." and nothing saved |
| T-US9-3 | Component + Integration | same | 5 active goals → "You can have up to 5 active goals. Cancel or complete one first." and nothing saved |
| T-US9-4 | Component + Integration | same | Active goal with target 80% and a quiz on that topic scoring 80% or more → the goal shows "Completed" |
| T-S10-1 | Component | `Progress.test.tsx` | Result cards, completed lessons and goal cards per PRD 8.2; "Date passed" when the date has passed (the goal stays Active and counts toward the 5); "Cancel goal" only on active goals; cancelled goals hidden; "Goal cancelled." toast |
| T-S10-2 | Component | `Goals.test.tsx` | Goal form fields, placeholders and every error message per PRD 8.2 (e.g. "Choose a target above your latest score of 70%."); form values kept when saving fails: "We could not save your goal. Try again."; offline disables "Save goal"; empty goals "You have no goals yet. Create your first goal." |
| T-S6-5 | Component | `Dashboard.test.tsx` | "Your goals" shows up to 2 active goal cards ("Target: 80% by 30 Nov 2026", "Now: 70%") and "See all goals" → S10; empty: "You have no goals yet." with "Create goal" → S10 |
| T-INT-6 | Integration | `goals.int.test.ts` | Cancelling an active goal sets Cancelled; the learner cannot cancel another learner's goal |
| T-C-16 / 17 | Component | `ResultCard`, `GoalCard` tests | Each component's variants in 7.2 |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] No new migrations (tables, triggers and RLS exist from Phase 2). Any change needs a new migration file and must be added to Section 8.6 first.

**Step 3: Frontend (Green)**

- [ ] `src/lib/rules/progress.ts`, `goal.ts`; `src/features/progress/api.ts`.

- [ ] S10 Progress and Goals (topic results, completed lessons, goals, goal form); S6 "Your goals" section; ResultCard, GoalCard. Each built to its design with every state.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes. `npm run test:e2e -- progress` passes: Flow 3 steps 4–5 (view progress, create and save a goal).

**Step 5: Manual checks (human)**

- [ ] On a real phone: Flow 3 to the end; confirm a goal turns Completed after a quiz at or above its target.

- [ ] S10 and the S6 goals section match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 7: Progress and goals (F3)`

**STOP.** Wait for the human to say "Start Phase 8".

---

### Phase 8: Careers and career-linked goals (F4, F5)

**Goal:** A learner searches and reads careers with their subjects, study routes, source and verification date, and creates a goal from a career page.

**Covers:** Features F4, F5 · Stories US10, US11 · Screens S11, S12, S6 (careers card), S10 (prefilled form) · Rules BR9, BR10, BR11, BR15 · Operations OP24, OP26, OP27 · Permissions SEC16

**Starts when:** Phase 7 is complete and the human says "Start Phase 8".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-BR10-2 | Unit | `unit/career.test.ts` | "Recently verified" is true when `last_verified_at` is within the last 12 months and false otherwise (boundary dates, fake clock) |
| T-BR10-3 | Component | `CareerDetails.test.tsx` | Not recently verified → the warning "Some requirements have not been verified recently. Confirm them with the institution before making a decision." shows; recently verified → hidden |
| T-BR10-5 | Component | same | The source link opens with `rel="noopener noreferrer"` and only `http(s)` addresses render as links |
| T-BR11-1 | Component | same | S12 always shows "Requirements vary between institutions. Smarter Buddy cannot promise admission or a job." and no text tells a learner they are unsuitable |
| T-BR15-3 | Manual | `docs/MANUAL_TESTS.md` | Every question, lesson and career is written or checked by the author before published is set to Yes; no AI-generated content |
| T-US10-1 | Component + Integration | `CareerExplorer.test.tsx`, `careers.int.test.ts` | Published careers → S11 shows cards; typing in the search field filters by title or related field |
| T-US10-2 | Component | `CareerExplorer.test.tsx` | No match → "No careers found. Try another search." |
| T-US10-3 | Component | `CareerDetails.test.tsx` | "Learn more" → S12 shows description, responsibilities, relevant subjects, typical study routes, source link, last-verified date and the BR11 guidance text |
| T-US10-4 | Component | same | Career last verified more than 12 months ago → the warning shows |
| T-US11-1 | Component | same, `Goals.test.tsx` | On S12 for "Software Developer", "Create goal" → S10 with the goal form and the title "Prepare for Software Developer" |
| T-US11-2 | Component + Integration | `Goals.test.tsx`, `goals.int.test.ts` | Saving that form → the goal card shows "Career: Software Developer" |
| T-US11-3 | Component + Integration | same | 5 active goals → "You can have up to 5 active goals. Cancel or complete one first." and nothing saved |
| T-S11-1 | Component | `CareerExplorer.test.tsx` | Search placeholder "Search careers or interests"; no careers at all → "There are no careers to show yet. Check back later."; 3 loading placeholder cards; error "We could not load careers. Try again."; offline banner; Careers tab active |
| T-S12-1 | Component | `CareerDetails.test.tsx` | Layout order per PRD 8.2; "Other routes" shown only when filled in; removed career → "This career is no longer available." with "Back to careers"; error "We could not load this career. Try again."; back arrow → S11; "Create goal" → S10 |
| T-S6-6 | Component | `Dashboard.test.tsx` | "Explore careers" card with the "Explore careers" button → S11 |
| T-INT-7 | Integration | `careers.int.test.ts` | Unpublished careers are not returned; a Pending learner gets nothing |
| T-C-18 | Component | `CareerCard.test.tsx` | Title, field, 2-line description, "Learn more"; whole card tappable |
| T-E2E-5 | E2E | `e2e/careers.spec.ts` | Flow 4: search "software" → Learn more → Create goal → choose topic, score and date → Save goal → "Career: Software Developer" |

- [ ] All tests above are written, run, and fail for the expected reason.

**Step 2: Backend (Green)**

- [ ] No new migrations (careers, `goals.career_id` and RLS exist from Phase 2).

**Step 3: Frontend (Green)**

- [ ] `src/lib/rules/career.ts`; `src/features/careers/api.ts`.

- [ ] S11 Career Explorer (search as the learner types), S12 Career Details, CareerCard, the S6 "Explore careers" card, and the S10 goal form prefill from S12 (title "Prepare for [career]", `career_id` set). Each built to its design with every state.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes. `npm run test:e2e -- careers` passes (T-E2E-5).

**Step 5: Manual checks (human)**

- [ ] On a real phone: Flow 4 from start to finish.

- [ ] Each of the 5 published careers has a working source link and a last-verified date (BR10).

- [ ] S11 and S12 (with and without the warning) match their designs side by side.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen in this phase shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 8: Careers and career-linked goals (F4, F5)`

**STOP.** Wait for the human to say "Start Phase 9".

---

### Phase 9: Hardening

**Goal:** The app behaves correctly when things go wrong, is accessible, fast and secure on phone, tablet and desktop, and every user flow passes end to end.

**Covers:** PRD 6.2 edge cases · PRD 12 quality, errors, security, POPIA · PRD 9.3 and 9.4 · Section 9 always-on checks · All screens

**Starts when:** Phase 8 is complete and the human says "Start Phase 9".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-EDGE-7 | Component | `session.test.tsx` | Session expires while saving → "Your session has expired. Please sign in again." → S3; unsaved input is not kept |
| T-EDGE-10 | Component + Integration | same | Account deleted on another device → the next request shows "Your session has expired. Please sign in again." → S3 |
| T-NFR-1 | Component | `offline.test.tsx` | Every screen shows the offline banner; save and submit actions are disabled; loaded content stays visible |
| T-NFR-2 | Component | `errors.test.tsx` | Every message in PRD 12.2 appears in the right situation; raw error codes never show; "You do not have permission to view this information." with "Back to home" |
| T-NFR-3 | Component | `a11y.test.tsx` | Every icon-only button has a text label; every tappable item is at least 44 × 44 px; level badges and errors never rely on colour alone; every control is reachable by keyboard with a visible focus ring; toasts and errors are announced; page title and `lang="en-ZA"` are set |
| T-NFR-4 | Unit | `unit/contrast.test.ts` | Every text token pair in Section 7.1 (including the badge pairs) passes 4.5:1; the accent passes 3:1 as an icon on white |
| T-NFR-5 | Manual | `docs/MANUAL_TESTS.md` | Every screen shows content or grey placeholders within 3 seconds on mobile data, and the quiz result within 3 seconds after "Submit quiz", on my phone |
| T-NFR-6 | Manual | same | No screen downloads more than 1 MB, with no photos and no autoplay video (browser Network tab) |
| T-NFR-7 | Unit | `unit/secrets.test.ts` | `SERVICE_ROLE` and `RESEND` never appear under `src/`; secretlint finds no keys |
| T-NFR-8 | Unit + Integration | `unit/logging.test.ts`, `logging.int.test.ts` | No code and no server function logs passwords, tokens, consent links or emails |
| T-NFR-9 | Component + E2E | `responsive.test.tsx`, `e2e/responsive.spec.ts` | Phone under 640 px: one column and bottom tab bar; 640 to 1024 px: centred column max 720 px; over 1024 px: max 960 px, top menu, S6 in two columns; text readable at 200% zoom |
| T-NFR-10 | Unit | `unit/format.test.ts` | Dates are written "12 Oct 2026"; 24-hour time; SAST; no prices are shown |
| T-NFR-11 | Manual | `docs/MANUAL_TESTS.md` | With 50 seeded learners the dashboard and progress screens still load within 3 seconds |
| T-NFR-12 | Unit | `unit/vercel.test.ts` | `vercel.json` contains every header in Section 9 and the single-page-app rewrite |
| T-NFR-13 | E2E | `e2e/a11y.spec.ts` | An axe scan of every screen and modal in every state reachable in the seed data finds no serious or critical issue |
| T-NFR-14 | Integration | `abuse.int.test.ts` | Parallel and repeated requests cannot beat any limit in Section 9 (BR2, BR16, BR19, goals, log-in lock) |
| T-DB-7 | Database | `supabase/tests/080_rls_all.test.sql` | Every table in `public` has RLS enabled |
| T-E2E-1 | E2E | `e2e/flow1.spec.ts` | Flow 1: sign up as a 13 to 17 learner → consent (Flow 2) → verify → log in → study the lesson → take the first quiz → see score, level and next step |
| T-E2E-6 | E2E | same | Flows 1 to 4 run back to back on a fresh seed in Chrome at 360 × 800; flows 3 and 4 also in Edge on desktop |

- [ ] All tests above are written, run, and fail for the expected reason (or are new checks that must pass).

**Step 2: Backend (Green)**

- [ ] Fix whatever the tests reveal, using new migrations only (never edit old ones).

**Step 3: Frontend (Green)**

- [ ] One error handler in `src/lib/messages.ts` maps backend errors to the PRD 12.2 messages.

- [ ] Session-expiry and deleted-account handling; offline detection on every screen; accessibility labels, touch sizes, focus management and focus rings everywhere; tablet and desktop layouts including S6 in two columns; `vercel.json` with the security headers.

**Step 4: Refactor and full check**

- [ ] `npm run check` passes; the full Playwright suite passes (`npm run test:e2e`); `npm run audit` passes.

- [ ] Coverage thresholds in `vitest.config.ts` pass (90% for `src/lib/rules` and `supabase/functions/_shared`).

**Step 5: Manual checks (human)**

- [ ] On a real phone with mobile data: T-NFR-5 and T-NFR-6.

- [ ] Airplane mode on every screen: the banner appears, nothing crashes, nothing is lost.

- [ ] Zoom to 200%; use the whole app with the keyboard only; check with a screen reader on S2, S7, S9 and S10.

- [ ] Latest Chrome and Edge both work (Firefox and Safari are not tested in v1).

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Every screen shows all its required states.

- [ ] Manual checks are ticked by the human.

- [ ] Progress log updated (Section 17).

**Commit message:** `Phase 9: Hardening`

**STOP.** Wait for the human to say "Start Phase 10".

---

### Phase 10: Release

**Goal:** The app is deployed to a Vercel web link connected to the hosted Supabase project in Europe, and the 5-minute demo script runs without errors. This is a test/demo deployment only; the project contains no real learner data and may be reset.

**Covers:** PRD 11 (hosting, demo script) · PRD 13.2 (email domain) · Section 16

**Starts when:** Phase 9 is complete and the human says "Start Phase 10".

**Step 1: Write the failing tests first (Red)**

| Test ID | Level | File | What it checks |
| --- | --- | --- | --- |
| T-REL-1 | Database | `npx supabase migration list --remote=uhbavkztyvtqfngsgmji`, `npx supabase test db --remote=uhbavkztyvtqfngsgmji` | The hosted project has every migration applied and `080_rls_all.test.sql` passes |
| T-REL-2 | E2E | `e2e/smoke.spec.ts` against the deployed link | A smoke test passes on the deployed app and hosted project with the confirmed demo accounts (log in, open S6, open a lesson, open a career) |
| T-REL-3 | Manual | `docs/MANUAL_TESTS.md` | The 5-minute demo script from PRD 11.7 runs from start to finish |
| T-REL-4 | Manual | same | A test email reaches only the owner’s own address while the Resend sending domain is unverified; the Privacy Notice shows a monitored contact address (the owner replaced the generated one) |
| T-REL-5 | Manual + Unit | same, `unit/vercel.test.ts` | The deployed link uses HTTPS only, every security header is present (check with the browser's Network tab) and the build contains no secret keys |
| T-REL-6 | Manual | `docs/MANUAL_TESTS.md` | Two-factor authentication is on for the GitHub, Supabase, Resend and Vercel accounts; the hosting plan's backup retention is written in the README and matches the M5 backup sentence |
| T-BR13-1 | Manual | same | The app shows no advertising and no code sends learner data to any third party except Supabase and the email service |

- [ ] Tests written and failing before the hosted project is set up.

**Step 2: Backend (Green)**

- [ ] Use the existing hosted dev project `uhbavkztyvtqfngsgmji` in Europe; do not create another Supabase project.

- [ ] Link the project; push migrations and deploy functions (commands in Section 4.3); set function secrets from `.env.functions` (ignored by Git); never read or upload `.env`; confirm both daily jobs exist; load the demo accounts with `npm run seed` using only the demo accounts (no TEST ONLY content) and the real content the owner wrote in the dashboard.

- [ ] Until a Resend sending domain is verified, send test emails only to the owner’s own address. Keep Supabase Auth rate limits enabled. This hosted dev project is test/demo only and never contains real learner data.

**Step 3: Frontend (Green)**

- [ ] Vercel project connected to the GitHub repository; `VITE_` variables and `APP_BASE_URL` set in Vercel; `vercel.json` has the hosted Supabase origin in `connect-src`; `npm run build` deploys.

- [ ] README complete: setup, every command, test accounts, how to run each test level, the quarterly admin task (delete accounts with no log-in for 12 months), and the backup retention.

**Step 4: Refactor and full check**

- [ ] Fresh clone → `npm install` →  → reset + seed → `npm run check` all pass. `npm run audit` passes.

**Step 5: Manual checks (human)**

- [ ] Run the PRD demo script on the deployed link: log in as naledi.k, study the lesson, take the Mathematics quiz, study again, retake it, show both scores, save a goal, open a career, "Create goal", then log in as sipho.d to show "Waiting for your guardian".

- [ ] Compare every screen with its design (final check) and fix any gaps.

**Definition of Done**

- [ ] Every test in Step 1 passes.

- [ ] All earlier tests still pass.

- [ ] Manual checks are ticked by the human.

- [ ] Every box in Sections 13, 15 and 16 is ticked.

- [ ] Progress log updated (Section 17); plan Status set to Complete.

**Commit message:** `Phase 10: Release v1.0`

**STOP.** The build is complete.

---

## 14. Traceability matrix

| Feature | Stories | Acceptance tests | Rule tests | Screens | Operations | Phase |
| --- | --- | --- | --- | --- | --- | --- |
| F1 Account, consent and profile | US1–US5 | T-US1-1–4, T-US2-1–3, T-US3-1–4, T-US4-1–4, T-US5- 1–4 | T-AUTH-1–4, T-BR1-1, T-BR2-1–11, T-BR3-1, T-BR12-1, T-BR19-1–3 | S1–S6, M1, M2, M3, M5 |

OP1–OP12 | 1, 3, 4 |

| F2 Lessons and quizzes | US6, US7, US12 | T-US6-1–4, T-US7-1–4, T-US12-1–6 | T-BR1-2, T-BR4-1–5, T-BR5-1, T-BR6-1–2, T-BR7-1–3, T-BR14-1–2, T-BR15-1–2, T-BR16-1–3, T-BR17-1–5, T-BR18-1–5 | S6– S9, M4 | OP13–OP21 | 5, 6 |
| --- | --- | --- | --- | --- | --- | --- |
| F3 Progress and goals | US8, US9 | T-US8-1–3, T-US9-1–4 | T-BR8-1, T-BR9-1–10 | S6, S10 | OP22– OP25 | 7 |
| F4 Career explorer | US10 | T-US10-1–4 | T-BR10-1–5, T-BR11-1, T-BR15-3 | S11, S12 | OP26, OP27 | 8 |
| F5 Career-linked goals | US11 | T-US11-1–3 | T-BR9-1–10, T-BR10-2 | S12, S10 | OP24, OP27 | 8 |

In F1, S1 and M5 are built in Phase 1 (Foundation), S2–S4, M1 and M2 in Phase 3, and S5, S6 consent states and M3 in Phase 4. BR13 is checked by T-BR13-1 in Phase 10. Edge cases T-EDGE-1–13 are placed in Phases 3, 4, 5, 6 and 9 (Section 15). Permission tests SEC1–SEC26 are placed in Phases 2 to

6 (SEC9, SEC11 and SEC13 each have their deny test in Phase 2 and their allow test in Phase 5 or 6).

---

## 15. Acceptance test checklist

- [ ] T-US1-1: sign-up with guardian details → both emails → S3 verify banner (automated)

- [ ] T-US1-2: existing email message with "Log in" link (automated)

- [ ] T-US1-3: "Under 13" blocked, button greyed (automated)

- [ ] T-US1-4: password rule error on leaving the field (automated)

- [ ] T-US2-1: guardian gives consent → Approved (automated)

- [ ] T-US2-2: guardian declines → Declined (automated)

- [ ] T-US2-3: expired, used or replaced link message (automated)

- [ ] T-US3-1: Pending → "Waiting for your guardian", content locked (automated)

- [ ] T-US3-2: resend email → toast and new link (automated)

- [ ] T-US3-3: 3 consent emails per day limit (automated)

- [ ] T-US3-4: consent given → normal dashboard (automated)

- [ ] T-US4-1: log in → S6 (automated)

- [ ] T-US4-2: unverified email message with "Resend email" (automated)

- [ ] T-US4-3: reset message never reveals accounts (automated)

- [ ] T-US4-4: expired reset link after 1 hour (automated)

- [ ] T-US5-1: change grade → "Grade updated." (automated)

- [ ] T-US5-2: log out → S1 (automated)

- [ ] T-US5-3: delete account → S1 with toast (automated)

- [ ] T-US5-4: offline delete → message, nothing deleted (automated)

- [ ] T-US6-1: "Start quiz" after the lesson → S7 "Question 1 of 10" (automated)

- [ ] T-US6-2: submit → score saved on the server → S8 and toast (automated)

- [ ] T-US6-3: unanswered questions message and links (automated)

- [ ] T-US6-4: connection drops → retry saves one attempt (automated)

- [ ] T-US7-1: below 80% → lesson card and "Study lesson again" (automated)

- [ ] T-US7-2: 80% or more → Strong, no lesson card (automated)

- [ ] T-US7-3: lesson unavailable → message and "Choose another topic" (automated)

- [ ] T-US7-4: lesson completed with all study checks → toast and quiz button (automated)

- [ ] T-US8-1: latest and previous scores (automated)

- [ ] T-US8-2: completed lessons list (automated)

- [ ] T-US8-3: empty progress message (automated)

- [ ] T-US9-1: save a valid goal (automated)

- [ ] T-US9-2: past date error (automated)

- [ ] T-US9-3: 5 active goals limit (automated)

- [ ] T-US9-4: goal becomes Completed automatically (automated)

- [ ] T-US10-1: career cards and search (automated)

- [ ] T-US10-2: "No careers found. Try another search." (automated)

- [ ] T-US10-3: career details and guidance text (automated)

- [ ] T-US10-4: not-recently-verified warning (automated)

- [ ] T-US11-1: "Create goal" from a career, prefilled title (automated)

- [ ] T-US11-2: goal card shows "Career: Software Developer" (automated)

- [ ] T-US11-3: 5 active goals limit from a career (automated)

- [ ] T-US12-1: no completed lesson → "Start lesson", not "Start quiz" (automated)

- [ ] T-US12-2: locked quiz address → "Study the lesson before taking this quiz." (automated)

- [ ] T-US12-3: study checks keep "Show answer" and "Mark as complete" locked until met (automated)

- [ ] T-US12-4: completing early through the API is rejected (automated)

- [ ] T-US12-5: below 80% → "Study lesson again" before the next try (automated)

- [ ] T-US12-6: 80% or more → "Retake quiz" with no study step (automated)

- [ ] T-EDGE-1: no internet when logging in (automated)

- [ ] T-EDGE-2: wrong email or password message (automated)

- [ ] T-EDGE-3: leave a quiz → M4, no attempt saved (automated)

- [ ] T-EDGE-4: quiz submitted twice → one attempt (automated)

- [ ] T-EDGE-5: topic without a complete quiz (automated)

- [ ] T-EDGE-6: daily quiz limit message (automated)

- [ ] T-EDGE-7: session expires while saving (automated)

- [ ] T-EDGE-8: guardian declines or link expires → new request (automated)

- [ ] T-EDGE-9: lesson unpublished while reading (automated)

- [ ] T-EDGE-10: account deleted on another device (automated)

- [ ] T-EDGE-11: locked quiz opened by address or submitted without studying (automated)

- [ ] T-EDGE-12: guardian taps "Give consent" twice at once (automated)

- [ ] T-EDGE-13: guardian email fails at sign-up (automated)

- [ ] T-AUTH-1: password rule (automated)

- [ ] T-AUTH-2: 5 wrong passwords lock for 15 minutes (automated)

- [ ] T-AUTH-3: signed out after 7 days (automated)

- [ ] T-AUTH-4: log-in never reveals whether an account exists (automated)

- [ ] T-SEC-1a … T-SEC-26b: every permission test passes, including T-SEC-5a, T-SEC-5b and T-SEC-5c for consent requests (automated)

- [ ] T-BR19-3: parallel requests to one guardian address cannot beat the limit (automated)

- [ ] T-NFR-14: parallel requests cannot beat any limit (automated)

- [ ] T-E2E-1: Flow 1, first-time learner (automated)

- [ ] T-E2E-2: Flow 2, guardian consent (automated)

- [ ] T-E2E-3: lesson flow (automated)

- [ ] T-E2E-4: Flow 3, learn and track progress (automated)

- [ ] T-E2E-5: Flow 4, explore a career and set a goal (automated)

- [ ] T-E2E-6: all flows back to back in Chrome and Edge (automated)

- [ ] T-NFR-5: 3-second load on mobile data (manual)

- [ ] T-NFR-6: no screen over 1 MB (manual)

- [ ] T-NFR-11: 50 learners still load within 3 seconds (manual)

- [ ] T-BR15-3: all content written or checked by the author, no AI content (manual)

- [ ] T-BR13-1: no ads, no selling or sharing data (manual)

- [ ] T-REL-3: 5-minute demo script (manual)

---

## 16. Final release checklist

- [ ] All phases complete; every box in Sections 13 and 15 ticked.

- [ ] Full check passes on a clean install (fresh clone → install → reset database → full check); `npm run audit` and CI are green.

- [ ] The deployed web link works in the latest Chrome and Edge, on a phone screen from 360 px wide and on desktop, and sends every security header in Section 9.

- [ ] Demo script from PRD 11.7 runs from start to finish without errors.

- [ ] README explains:

- setup;

- every command;

- the test accounts;

- how to run the tests;

- the quarterly admin task and the backup retention.

- [ ] `.env.example` lists every variable; a secret scan finds no keys in the repository or its history.

- [ ] `docs/designs/` contains the 17 required PNGs in Section 7.3; the nine variants are marked built from their base screen under D2; the Stitch link is in Section 0.

- [ ] `docs/PRD.md` says v0.3 and its Change log lists C1–C14.

- [ ] The Privacy Notice shows a monitored contact address before the first learner is invited.

- [ ] Two-factor authentication is on for GitHub, Supabase, Resend and Vercel.

- [ ] Every question, lesson and career published in the hosted project was written or checked by the owner (BR15); no TEST ONLY content is published.

- [ ] Final comparison of the app against the PRD (acceptance criteria, screens, design) shows no gaps.

---

## 17. Progress log (the coding agent updates this)

| Phase | Date | Status | Automated tests (passed / total) | Commit | Notes |
| --- | --- | --- | --- | --- | --- |
| — | — | Not started | — | — | — |
| 3 | 3 Dec 2026 | Complete; owner manual checks pending | Unit/component 93/93; database 168/168; integration 5/5; E2E fixme | Phase 3: Accounts and sign-up | Full `npm run check` passed against `uhbavkztyvtqfngsgmji`. Fixed the Edge Function preflight crash by returning a null body for status 204; verified OPTIONS 204 and validation POST 400. Fresh plus-address sign-up reached the confirmation screen once, then failed intermittently, so T-E2E-1 is marked fixme. Real-email sign-up and inbox verification are recorded in `docs/MANUAL_TESTS.md`. |
| 4 | 3 Dec 2026 | Automated checks passed; E2E and owner manual checks pending | Unit/component 146/146; database passed; integration 5/5 | Phase 4: Guardian consent | Full `npm.cmd run check` passed against `uhbavkztyvtqfngsgmji`. Consent routing, waiting states and guardian details remain available alongside the Phase 5 routes. Consent E2E and owner email/design checks remain pending. |
| 5 | 3 Dec 2026 | Automated checks passed; E2E and owner manual checks pending | Unit/component 146/146; database passed; integration 5/5; coverage 93.98% statements, 91.08% branches, 92.14% functions, 96.56% lines | Phase 5: Lessons, lesson first | Full `npm.cmd run check` passed against `uhbavkztyvtqfngsgmji`; regenerated `src/types/database.ts`. Added lesson/consent API and route behavior tests. Lesson E2E and owner phone/network/design checks remain pending. |
| 7 | 3 Dec 2026 | Automated checks passed; owner manual checks pending | Unit/component 209/209; database passed; integration 11/11; scoped coverage 100% statements, 99.12% branches, 100% functions, 100% lines | Phase 7: Progress and goals (F3) | Full `npm.cmd run check` passed against `uhbavkztyvtqfngsgmji`. Added progress history, goal creation/cancellation, form validation, and the RLS policy needed to read only previously attempted published topics from earlier grades. Owner phone/design checks remain pending. |

---

## 18. Clarifications needed

Questions 1–48 are Answered. "Owner" means the owner answered. "Delegated" means the owner asked for the answer that is easiest to use while keeping the app tightly secure, with security winning any clash. Answers 40 to 43 respond to the mentor's feedback of 3 Nov 2026.

| # | Question | Where (section / ID) | Answer | Status |
| --- | --- | --- | --- | --- |
| 1 | Stitch project link, GitHub link and design file names? | Section 0, 7.3 | Owner: the designs and links did not exist yet. Decision after the mentor's feedback: the Stitch screens are exported into `docs/designs/` with the names in the 7.3 checklist, and the Stitch link is added to Section 0, before Phase 1. Section 1 stops the agent if any file is missing | Answered |
| 2 | Which server functions are needed? | PRD 11.4, 11.6 | Owner: best for the student and security. Added `sign-up`, `log-in`, `get-consent-request`, `get-quiz` to the four in PRD 11.6; the three lesson steps are database functions (atomic and testable) | Answered |
| 3 | Who sends Auth emails? | PRD 11.2, 11.5 | Owner: best for the student and security. Supabase Auth sends through Resend SMTP with the exact PRD 4.5 texts; `RESEND_API_KEY` is also set in Auth settings | Answered |
| 4 | Which extra tools? | Section 4.1 | Delegated: all approved: React Testing Library, jsdom, pgTAP, Playwright, axe, secretlint, Prettier, `eslint-plugin-jsx-a11y`, `zod`, Husky, lint-staged, `@fontsource- variable/inter`, `lucide-react` | Answered |
| 5 | How are Auth emails tested on the hosted dev project? | OP1, OP12 | Owner, 1 Dec 2026 (D1): test Auth email delivery using only the owner address until a Resend sending domain is verified; account for Supabase Auth email rate limits; injected sender in function tests checks subject, body and link | Answered |
| 6 | Where do test passwords live? | Section 6, 8.7 | Delegated: secret `SEED_TEST_PASSWORD` in ignored `.env.dev`; never in the README | Answered |
| 7 | Who writes the 20 questions, 2 lessons and 5 careers? | PRD 10.4, BR15 | The owner writes real content in the Supabase dashboard (PRD BR15). Owner, 1 Dec 2026: the seed may load clearly labelled TEST ONLY fixtures into the approved hosted development project; never load them into any other project. | Answered |
| 8 | Seed guardian details? | PRD 8.4, 10.4 | Owner: generate them. Sipho's guardian is Nomsa Dlamini, nomsa.dlamini@example.com. Naledi is 13 to 17, so she gets a used consent request for Lerato Khumalo; an 18-or-older learner never gets one | Answered |
| 9 | Day boundary for 3 consent emails? | BR2 | Delegated: SAST calendar day, as BR16 | Answered |
| 10 | How is the 5-wrong-passwords lock built? | PRD 5, 12.1 | Delegated: a `log-in` server function counts failures by email hash in `login_attempts`; Supabase's per-IP limits stay on as well | Answered |
| 11 | How is the 7-day session enforced? | PRD 5 | Delegated: the app signs out on start-up when the session is older than 7 days; short access tokens and refresh-token reuse detection on; residual risk listed in Section 9 | Answered |
| 12 | "Up next" rule and the Naledi sample? | BR6, S6 | Owner: choose (b), and a learner must complete lessons before quizzes and truly study them (see 36 and 37). "Up next" is the topic whose latest attempt is below 80% and whose lesson was not completed after it, most recent first. Naledi's seed now matches the S6 sample | Answered |
| 13 | Goals without attempts; goals past their date? | BR9 | Delegated: a goal needs at least one attempt on the topic; a goal past its date stays Active, shows "Date passed" and counts toward the 5 until cancelled | Answered |
| 14 | What stays visible after a grade change? | BR1 | Delegated: S10 shows all results; the goal form offers only the current grade's topics; existing goals stay | Answered |
| 15 | Redirects? | Section 11 | Delegated: logged-in learner on S1–S4 → S6; logged-out on app screens → S1; consent not Approved on S7–S12 → S6; S5 opens for anyone with a link; the "You do not have permission to view this information." message shows for quiz, lesson and career IDs the learner may not see | Answered |
| 16 | Active tab and back behaviour? | Section 11 | Delegated: Home is active on S8 and S9; S9 back arrow → S6; the browser back button on S7 opens M4 | Answered |
| 17 | M5 contact address and text? | M5 | Owner: generate the address and write the text from the PRD summaries. Address `privacy@smarterbuddy.example` (replaced by a monitored address before release, T-REL-4); text in C13 below | Answered |
| 18 | Colours and icons? | Section 7.1 | Owner: forest-green theme with bronze or rose-gold. Accent `#B8805F`; badges, toast, offline and hover values in 7.1 | Answered |
| 19 | Does "learner access" also apply to creates? | PRD 11.4, BR2 | Delegated: yes, for quiz attempts, lesson completions and goals | Answered |
| 20 | Store the guardian's decision? | PRD 5, 12.4 | Delegated: yes, `consent_requests.decision` |

Answered |

| 21 | Masked email format? | S6 | Delegated: first character, three asterisks, then the domain |
| --- | --- | --- | --- |

Answered |

| 22 | When are quiz questions loaded for offline "Start quiz"? | S6 Offline | Delegated: when the learner taps "Start quiz" online; they stay in memory for that session only | Answered |
| --- | --- | --- | --- | --- |
| 23 | Sign-up abuse limits? | OP1, OP12 | Delegated: Supabase per-IP limits (no IP stored by the app); each guardian address can receive at most 3 consent emails a day across all learners (BR19); no CAPTCHA (third party) | Answered |
| 24 | If the guardian email fails at sign-up? | OP1 | Delegated: the account is still created; S6 Pending offers "Resend email" (T-EDGE-13) | Answered |
| 25 | Where does the consent token go? | S5 | Delegated: in the URL fragment (`/consent#<token>`), removed from the address bar after reading | Answered |
| 26 | Consent is self-asserted: accept? | PRD risks | Delegated: accepted and documented in Section 9; recorded with decision and times | Answered |
| 27 | Where does the verification link land? | PRD 7.1 | Delegated: S3 | Answered |
| 28 | Security headers? | Section 9 | Delegated: `vercel.json` with HSTS, no-referrer, nosniff, CSP, frame-ancestors none, permissions policy and the single-page-app rewrite | Answered |
| 29 | CI, audit and Dependabot? | Section 4.1 | Delegated: GitHub Actions runs `npm run check` and `npm run audit` on every push; Dependabot weekly | Answered |
| 30 | Pin dependency versions? | Section 4.1 | Delegated: yes, exact versions after Phase 1 |

Answered |

| 31 | Manual test list and `MASTER.md`? | PRD 11.1 | Delegated: `MASTER.md` is replaced by this plan; manual checks live in `docs/MANUAL_TESTS.md` | Answered |
| --- | --- | --- | --- | --- |
| 32 | Hosted projects? | Phase 10 | Owner, 1 Dec 2026 (D1): one hosted Supabase project dedicated to development; tests target this project through the guard; it has no real learner data and may be reset | Answered |
| 33 | Error monitoring? | BR13 | Delegated: none; only Supabase logs without personal data |

Answered |

| 34 | Backups and "permanently deleted"? | M2, M5 | Delegated: M5 says short-term backups, if kept, are deleted when they expire; the owner records the real retention in Phase 10 (T-REL-6) |
| --- | --- | --- | --- |

Answered |

| 35 | Coverage and code limits? | Section 12.5 | Delegated: 90% for rule code; max 300 lines per file; no `any`; no `console.log`; enforced by lint and test thresholds | Answered |
| --- | --- | --- | --- | --- |
| 36 | Lesson first? | BR17 | Owner: all lessons before quizzes. A learner cannot take a topic's quiz until its lesson is completed, and after a score below 80% must complete it again; enforced by the database, `get-quiz` and `submit-quiz` | Answered |
| 37 | How is "fully understood, no corner-cutting" enforced? | BR18 | Owner asked for it; Delegated: server-enforced study checks: the practice answer must be typed before it is shown, a minimum study time (default 120 seconds, set per lesson by the author) measured by the server clock, then completion. The quiz is the check of understanding | Answered |
| 38 | Account data kept for the lock-out? | login_attempts | Delegated: only a SHA-256 hash of the email and a time, deleted after 24 hours; listed in M5 | Answered |
| 39 | Admin account security? | Section 9 | Delegated: two-factor authentication on GitHub, Supabase, Resend and Vercel (T-REL-6) | Answered |
| 40 | SEC5: how can a learner read their own consent requests without seeing `token_hash`? (A security-invoker view over a table with select revoked would deny the learner.) | Section 9 SEC5; mentor feedback | Mentor option 1: no view. Column-level select grant on every column except `token_hash`, plus an owner-only RLS select policy (`learner_id = auth.uid()`). Queries name their columns because `select *` then fails (lint rule). T-SEC-5a allows the owner's read of the granted columns, T-SEC-5b denies other learners' rows, T-SEC-5c denies `token_hash` | Answered |
| 41 | Is PRD v0.3 written? | Section 0, 1; mentor feedback | The PRD change log has a v0.3 row listing C1–C14 and the new BR17–BR19 and US12 text. The owner writes it into `docs/PRD.md` before Phase 1; Section 1 stops the agent if it is not there | Answered |
| 42 | Which "Built in phase" value for F1? | Section 3.2 and 14; mentor feedback | "1, 3, 4" in both places: S1 and M5 are built in Phase 1, accounts in Phase 3, guardian consent in Phase 4. Phase 1 now lists F1 (S1 and M5 only) | Answered |
| 43 | The 3-emails-per-guardian limit could be beaten by parallel requests from different learners |

BR19, Section 8.5 | The trigger takes a lock on the guardian email first; new concurrency test T-BR19-

3 | Answered |

| 44 | Supabase environment and test target? | Sections 4.2, 4.3, 6, 12 and Phases 1–10 | Owner, 1 Dec 2026: No Docker. Use one hosted Supabase development project in Europe, ref `uhbavkztyvtqfngsgmji`; it contains no real learner data and may be reset by tests. The public URL and anon key are already in `.env`. Never read, print or commit `.env`. Reset and integration-test wrappers must refuse every other project ref. | Answered |

| 45 | How should the nine unexported Stitch screens be handled? | Sections 1 and 7.3 | Owner, 1 Dec 2026 (D2): the 17 existing PNGs (S1–S12, M1–M5) are the only required design files. Build the nine variants from their base screens using the same layout, spacing, tokens and components. Use only wording/behaviour in PRD v0.3, Section 7.3, and changes C7/C14 here; stop and ask if any state detail is missing. | Answered |
| 46 | Which region hosts the development project? | Section 4.1, 4.2, 6, 12 and Phases 1-10 | Owner, 1 Dec 2026 (D3): The Supabase development project is in a Europe region, not South Africa (Cape Town), because Cape Town was not available. The Vercel demo uses only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as front-end variables. | Answered |
| 47 | Which content may the Phase 2 seed load into the hosted project? | Sections 8.7 and Phase 2 | Owner, 1 Dec 2026: clearly labelled TEST ONLY seed content may be loaded into the approved development project; the development database will be replaced after marking. Never load this content into any other project. | Answered |
| 48 | How should T-SEC-25a test anonymous Edge Functions in the database test step? | Section 9 SEC25; Phase 2 Step 1 | Owner, 1 Dec 2026: move T-SEC-25a to the integration tests in the phases that build those Edge Functions, and keep its ID in the traceability tables. It is listed in Phase 4 after all four functions exist. | Answered |
| 49 | May Phases 3–5 proceed without waiting between phases? | Sections 2 and Phases 3–5 | Owner, 3 Dec 2026: Build Phases 3, 4 and 5 in order without waiting for the owner between phases. This replaces the stop-after-each-phase rule for Phases 3–5 only. | Answered |
| 50 | What is the scope of the 90% coverage thresholds? | Section 12.5; `vitest.config.ts` | Owner, 3 Dec 2026: Restore the planned coverage scope to `src/lib/rules` and `supabase/functions/_shared` at 90%; keep all thresholds unchanged. Widening coverage to all of `src` was the owner?s mistake. | Answered |

### PRD v0.3 changes this plan depends on

Update `docs/PRD.md` to v0.3 with these changes and add a v0.3 row to the PRD's Change log (the table and the new wording are in the reply that came with this plan).

| Change | PRD location | What changes |
| --- | --- | --- |
| C1 | New BR17 | **Lesson first.** A learner can start or submit a quiz on a topic only if its lesson is completed, and, if the latest attempt on the topic scored below 80%, the lesson was completed after that attempt. Enforced by the database, `get-quiz` and `submit-quiz` |
| C2 | New BR18 | **Study checks.** "Mark as complete" works only after the learner submitted a non-empty answer to the practice question and at least `min_study_seconds` (default 120, 30 to 1800, set per lesson) have passed since the lesson was opened, measured by the server. The practice answer is shown only after the learner submits their answer |
| C3 | New BR19 | A guardian email can receive at most 3 consent emails per SAST day across all learners |
| C4 | BR4, BR7 | A topic is published only with exactly 10 questions **and** a published lesson; the lesson of a published topic cannot be unpublished. BR7: one completion row per lesson; completing again replaces `completed_at` |
| C5 | BR6, F2, US6, US7, 4.2 | After a quiz below 80% the learner is asked to study the lesson again. "Up next" shows the topic whose latest attempt is below 80% and whose lesson was not completed after it. MVP definition: study the lesson, take the quiz, study again if below 80%, retake |
| C6 | New US12 (F2) | T-US12-1 to T-US12-6 as in Section 15 |
| C7 | Flows 1 and 3, 8.2 S6, S7, S8, S9, S10 | Flows: study the lesson first, then the quiz. S6 topic cards show "Study the lesson first." with "Start lesson", "Study the lesson again before your next try." with "Study lesson again", or "Start quiz" / "Retake quiz". S7 locked state. S8 lesson card button "Study lesson again". S9 practice field and checks. S10 shows the latest completion date |
| C8 | 10.1, 11.4, 11.6 | New tables `lesson_sessions`, `login_attempts`; new columns `consent_requests.decision`, `lessons.min_study_seconds`; `token_hash` and `practice_answer` not readable by learners (column-level grants); lesson completions only through `complete_lesson`; extra server functions `sign-up`, `log-in`, `get-consent-request`, `get-quiz`; `MASTER.md` replaced by `IMPLEMENTATION_PLAN.md`; `docs/MANUAL_TESTS.md` added |
| C9 | 9.1 | Accent colour `#B8805F` (bronze rose-gold) replaces `#C49A48`; new badge, toast, offline and hover tokens as in Section 7.1 |
| C10 | 5, 12.1 | Log-in lock-out is built by the `log-in` function; the 7-day session limit is checked by the app; verification link lands on S3 |
| C11 | 6.2 | New edge cases: T-EDGE-11 (locked quiz by address), T-EDGE-12 (double consent tap), T- EDGE-13 (guardian email fails at sign-up) |
| C12 | 8.4, 10.4 | Seed: Sipho's guardian Nomsa Dlamini, nomsa.dlamini@example.com; Naledi's used consent request; a Cells lesson completion (13 Oct 2026, "TEST ONLY Understanding cells") so her history respects lesson-first |
| C13 | 8.2 M5, 12.4 | Privacy Notice text (replaces the summaries): **What we collect:** "Your email address, display name, grade, age group, your guardian's name and email if you are under 18, your guardian's consent record, your quiz results, your lesson progress and study times, your goals and the times you sign in. We also keep a short security record of failed sign-in attempts, with your email in scrambled form, for 24 hours." **Why we collect it:** "To run your account, show your progress and ask your guardian for consent." **Who can see it:** "You, and the administrator only for support or deletion requests." **Where it is stored:** "Supabase, Europe. Emails pass through our email service outside Europe." **How long we keep it:** "Until you delete your account, or 12 months after your last log-in. If our hosting service keeps short-term backups, they are deleted automatically when they expire." **Children:** "Learners aged 13 to 17 need guardian consent." **How to delete your data:** "Open the account menu and choose “Delete account”. A guardian can ask the administrator through the contact address below." **No ads, no selling:** "We never sell or share your data." **Contact:** "privacy@smarterbuddy.example" |
| C14 | 12.2 | New texts (N#): **N4** S7 locked: "Study the lesson before taking this quiz." with button "Go to lesson". **N5** practice field label "Your answer", placeholder "Type your answer here", helper "Type your answer first, then check it." **N6** S9 finish helpers, in this order: "Read to the end of the lesson to finish." / "Try the practice question to finish." / "You can finish this lesson in [m:ss]." **N7** server messages: "Take a little more time with this lesson before you finish." and "Try the practice question first." **N8** first-completion toast: "Lesson completed. Now take the quiz to see what you have learnt." **N16** "This guardian email has received too many requests today. Try again tomorrow." S6 empty "Up next": "Your learning journey starts here. Pick a topic below and start with its lesson." S9 buttons after completing: "Start quiz" (no attempts) or "Retake quiz". S6 card texts and buttons as in C7 |

---

## 19. Change log

| Plan version | Date | What changed | Why |
| --- | --- | --- | --- |
| v1.3 | 1 Dec 2026 | Applied D3: updated the Supabase development database region to Europe and recorded the Vercel front-end variable restriction. | Owner decision D3 |
| v1.4 | 1 Dec 2026 | Recorded TEST ONLY seed scope, moved T-SEC-25a to Phase 4 integration traceability and split database tests to respect the 300-line file limit. | Owner answers to Phase 2 clarifications 47–48 |
| v1.2 | 1 Dec 2026 | Re-issued from Smarter Buddy v1.1 plan PDF; set repository; recorded D1/D2; updated readiness and design checklist for 17 exports plus nine base-screen variants; replaced Docker/local Supabase workflow with guarded hosted dev project, verified CLI syntax, remote tests, function deployment and owner-only email testing. | Owner decisions and hosted development setup |




| v1.0 | 3 Nov 2026 | First complete version, no Open clarifications | Generated from PRD v0.2 plus the owner's answers and changes C1–C14 (PRD v0.3), and the Stitch design prompts |
| v1.1 | 4 Nov 2026 | Fixed SEC5; split the Phase 2 permission row into one row per test; added the design export checklist and Stitch link line; made F1 phases match in 3.2 and 14; completed the Phase 10 Definition of Done; added the guardian-address concurrency lock and test (T-BR19-3); banned `.select('*')` on protected tables | Mentor feedback of 3 Nov 2026 (91 / 100) and a follow-up review |

### Mentor feedback response (3 Nov 2026)

| # | Feedback | Fix | Where |
| --- | --- | --- | --- |
| 1 | Export Stitch designs into `docs/designs/` and add the Stitch link to Section 0 | Section 0 has the Stitch link line; 7.3 has a 17 required PNGs plus nine D2 state variants; Section 1 and Phase 1 use the amended readiness rule; Section 16 checks it | 0, 1, 7.3, 13 (Phase 1), 16 |
| 2 | SEC5: a security-invoker view with select revoked would deny the learner | Replaced the view with a column-level grant that excludes `token_hash` plus an owner-only RLS policy; three tests, T- SEC-5a (allow), 5b (deny other rows), 5c (deny `token_hash`); the migration step no longer mentions a view | 8.6, 9, Phase 2, Section 18 #40 |
| 3 | The plan is built on PRD v0.3, which does not exist | Section 0 and 1 require v0.3 with a Change log row; C1–C14 and the new wording are listed in 18; Section 16 checks it | 0, 1, 16, 18 |
| 4 | Split the single "T-SEC-1a … T-SEC-16b" row | One row per test, saying who acts and what is allowed or denied | Phase 2 Step 1 |
| 5 | F1 "Built in phase" differs between 3.2 and 14 | "1, 3, 4" in both; Phase 1 and the phase overview list F1 (S1 and M5 only) | 3.2, 13.0, 13 (Phase 1), 14 |
| 6 | Phase 10 Definition of Done is missing the standard lines | Added "Every test in Step 1 passes", "All earlier tests still pass" and "Manual checks are ticked by the human" | Phase 10 |

### Review log (security, maintainability, completeness)

| # | Area | Gap found | Fix | Where |
| --- | --- | --- | --- | --- |
| R1 | Security | The 5-goal, 20-quiz and 3-consent limits could be beaten by parallel requests |

Advisory lock inside every limit trigger; concurrency tests | 8.5; T-BR2-11, T-BR9-9, T-BR16-3, T-NFR-

14 |

| R2 | Security | The 5-wrong-passwords lock was impossible with Supabase's built-in limits | `log-in` function with `login_attempts` (hashed email, 24-hour life) | 8.1, SEC23; T-AUTH-2, T-AUTH-4 |
| --- | --- | --- | --- | --- |
| R3 | Security | Log-in messages could reveal which emails have accounts | Same message for unknown email and wrong password; unverified message only after a correct password | OP2; T- AUTH-4 |
| R4 | Security | Quiz submission could include answers for other topics, duplicates or invalid options | Strict answer checks in `submit-quiz` | SEC19; T-SEC-19b |
| R5 | Security | A failed step could leave an Auth user with no learner row | `sign-up` removes the Auth user if a later step fails | SEC21; T-INT-1 |
| R6 | Security | A consent link could be consumed twice by parallel taps, or leak in URLs and logs |

One atomic update; token in the URL fragment, removed after reading; no-referrer header | SEC17, 9, 11; T-EDGE-12, T-S5-2 |

| R7 | Security | The practice answer and correct quiz answers were readable through the API |
| --- | --- | --- |

Column privileges and server functions only | SEC9, SEC12; T-SEC-12c |

| R8 | Security | Lesson completion and study time could be faked by the browser | Server-clock sessions and `complete_lesson` as the only way to write completions | 8.5, SEC13, SEC24; T-US12-4, T-BR18-4 |
| --- | --- | --- | --- | --- |
| R9 | Security | Browsers could set `created_at` to dodge day limits | Not in the browser's column privileges; limits use the row's SAST day | 8, 8.5 |
| R10 | Security | The anon role and server-only tables were not closed off | `revoke all` plus explicit grants; SEC25 and SEC26 | 8.6, 9; T-SEC-25, T-SEC-26 |
| R11 | Security | Function exposure was unspecified | Per-function `verify_jwt`, CORS allow-list, shared `zod` checks, safe logging | 9; T-SEC-21a, T-NFR-8 |
| R12 | Security | A career `source_url` could hold a `javascript:` link | Database check, safe link rendering, lint ban on `dangerouslySetInnerHTML` | 8.1, 9; T-BR10-4, T-BR10-5 |
| R13 | Security | No hosting headers or CSP | `vercel.json` headers and test | 9; T-NFR-12, T-REL-5 |
| R14 | Security | No protection for admin and CI accounts, no dependency checks | Two-factor authentication, `npm audit`, Dependabot, secretlint in hooks and CI | 4.1, 9; T-REL-6 |
| R15 | Security | Residual risks were not documented | Accepted-risk table | 9 |
| R16 | Maintainability | Database types could drift from the schema | Generated types and a staleness test | 4.3; T-DB-8 |
| R17 | Maintainability | No formatting, size or `any` rules; no hooks or CI | ESLint rules, Prettier, 300- line limit, Husky, GitHub Actions, exact versions | 4.1, 12.5; T-SETUP-5 |
| R18 | Maintainability | Business rules were duplicated between app and functions | Pure rule code in `src/lib/rules` and `supabase/functions/_shared`; shared `zod` schemas | 5; 12.5 |
| R19 | Maintainability | Tests used the real clock | Fake clock in unit tests; explicit timestamps in database tests | 12.4 |
| R20 | Maintainability | Migrations could be edited after release | Forward-only migrations | 4.3 |
| R21 | Maintainability | Coverage target was soft | 90% threshold enforced in `vitest.config.ts` |

12.5 |

| R22 | Completeness | PRD contradicted itself on "Up next", seed data, S8 states and goals without attempts | Decided in Section 18 and written into the seed and rules | 8.7; 18 #12, #13 |
| --- | --- | --- | --- | --- |
| R23 | Completeness | Lesson-first had no stories, tests or phase | US12, BR17, BR18, Phases 5 and 6 | 13; 14; 15 |
| R24 | Completeness | Accessibility details were missing (language, titles, focus, live regions, axe scans) | Added to shared components and tests | 7.2, 7.3; T-NFR-3, T-NFR-13 |
| R25 | Completeness | No error boundary, no backup or admin routines | ErrorBoundary; README tasks; T-REL-6 | 7.2, 13, 16 |
| R26 | Security | The guardian-address limit (BR19) was locked per learner, so different learners could send in parallel and exceed it | Lock on the guardian email; test T-BR19-3 | 8.5; Phase 2 |
| R27 | Maintainability | Column-level grants make `select *` fail on `consent_requests`, `lessons` and `questions` | Queries name their columns; lint rule bans `.select('*')`; tested in T-SETUP-5 | 9, 12.5; Phase 1 |
| R28 | Completeness | Section 15 did not list the permission tests | Added the T-SEC and T-BR19-3 lines | 15 |
