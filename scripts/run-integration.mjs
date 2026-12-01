import { spawnSync } from 'node:child_process';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const result = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', 'run', '--config', 'vitest.integration.config.ts'],
  { stdio: 'inherit' },
);
process.exit(result.status ?? 1);
