# Smarter Buddy

Smarter Buddy helps South African learners in Grades 8–12 practise school topics and explore careers. Phase 1 provides the Welcome screen and Privacy Notice.

## Requirements

- Node.js 22.18 or newer and npm
- Git, VS Code, Chrome and Edge
- Access to the hosted Supabase development project `uhbavkztyvtqfngsgmji` in Europe

The project uses the hosted Supabase development database. Do not start Docker or link another Supabase project.

## Set up

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env.dev`, then open `.env.dev` in Notepad with `notepad .env.dev`. Add the project’s public URL and anon key, project ref, service role key and a test-only password. Find the URL and keys in Supabase Dashboard → Project Settings → API. Keep secret values in `.env.dev`; never put them in source code or Git.
3. Sign in to Supabase CLI with `npx supabase login`.
4. Link only the development project with `npx supabase link --project-ref uhbavkztyvtqfngsgmji`.
5. Start the app with `npm run dev`.

The checked-in `.env` supplies the browser app’s public Supabase settings. Never open or commit it. If it is missing, copy `.env.example` to `.env` and add only `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Notepad.

## Checks

- `npm test` runs unit and component tests.
- `npm run test:e2e -- launch` runs the Welcome launch test in Playwright Chromium.
- `npm run check` first resets and seeds the approved hosted development project, then runs lint, format, type, unit, database and integration checks. The database is reserved for development and test data.
- `npm run audit` checks dependencies for high-severity vulnerabilities.

Every package dependency is pinned to an exact version. `.npmrc` enables exact-version installs.
