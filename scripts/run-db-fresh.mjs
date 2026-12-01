import { spawnSync } from 'node:child_process';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const cli = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const reset = spawnSync(
  cli,
  ['supabase', 'db', 'reset', '--remote=uhbavkztyvtqfngsgmji', '--no-seed', '--yes'],
  { stdio: 'inherit', shell: process.platform === 'win32' },
);
if (reset.status !== 0) process.exit(reset.status ?? 1);

const seed = spawnSync(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', 'seed'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
process.exit(seed.status ?? 1);
