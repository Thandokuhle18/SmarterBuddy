import { access } from 'node:fs/promises';

try {
  await access(new URL('../src/types/database.ts', import.meta.url));
} catch {
  console.log('Database types are generated after the Phase 2 schema exists.');
}
