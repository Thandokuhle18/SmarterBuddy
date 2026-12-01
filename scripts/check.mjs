import { spawnSync } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const steps = [
  ['run', 'db:fresh'],
  ['run', 'lint'],
  ['run', 'format:check'],
  ['run', 'typecheck'],
  ['run', 'types:check'],
  ['test'],
  ['run', 'lint:db'],
  ['run', 'test:db'],
  ['run', 'test:integration'],
];

for (const args of steps) {
  console.log(`\n> npm ${args.join(' ')}`);
  const result = spawnSync(npm, args, { stdio: 'inherit', shell: process.platform === 'win32' });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
