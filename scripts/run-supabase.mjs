import { spawnSync } from 'node:child_process';

const cli = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const result = spawnSync(cli, ['supabase', ...process.argv.slice(2)], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
process.exit(result.status ?? 1);
