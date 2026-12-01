import { spawnSync } from 'node:child_process';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const vitest =
  process.platform === 'win32' ? 'node_modules/.bin/vitest.cmd' : 'node_modules/.bin/vitest';
const result = spawnSync(vitest, ['run', '--config', 'vitest.integration.config.ts'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
});
process.exit(result.status ?? 1);
