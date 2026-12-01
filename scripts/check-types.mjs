import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { format, resolveConfig } from 'prettier';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const cli = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const generated = spawnSync(
  cli,
  [
    'supabase',
    'gen',
    'types',
    '--lang=typescript',
    '--schema',
    'public',
    '--remote=uhbavkztyvtqfngsgmji',
  ],
  { encoding: 'utf8', shell: process.platform === 'win32' },
);
if (generated.status !== 0) {
  process.stderr.write(generated.stderr ?? 'Database type generation failed.\n');
  process.exit(generated.status ?? 1);
}

const checkedIn = await readFile(
  new URL('../src/types/database.ts', import.meta.url),
  'utf8',
).catch(() => '');
const prettierConfig = (await resolveConfig('src/types/database.ts')) ?? {};
const expected = await format(`/* eslint-disable max-lines */\n${generated.stdout}`, {
  ...prettierConfig,
  filepath: 'src/types/database.ts',
});
if (checkedIn !== expected) {
  console.error('src/types/database.ts is stale. Run npm run types.');
  process.exit(1);
}
