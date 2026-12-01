import { spawnSync } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { format, resolveConfig } from 'prettier';

const guard = spawnSync(
  process.execPath,
  ['--env-file=.env.dev', 'scripts/assert-dev-project.ts'],
  { stdio: 'inherit' },
);
if (guard.status !== 0) process.exit(guard.status ?? 1);

const cli = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const result = spawnSync(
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
if (result.status !== 0) {
  process.stderr.write(result.stderr ?? 'Database type generation failed.\n');
  process.exit(result.status ?? 1);
}

await mkdir('src/types', { recursive: true });
const prettierConfig = (await resolveConfig('src/types/database.ts')) ?? {};
const generatedTypes = await format(`/* eslint-disable max-lines */\n${result.stdout}`, {
  ...prettierConfig,
  filepath: 'src/types/database.ts',
});
await writeFile('src/types/database.ts', generatedTypes, { encoding: 'utf8' });
