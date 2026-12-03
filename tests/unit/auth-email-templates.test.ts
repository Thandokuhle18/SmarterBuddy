import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { expect, it } from 'vitest';

it('uses the exact PRD message for learner verification and password reset', async () => {
  const confirmation = await readFile(resolve('supabase/templates/confirmation.html'), 'utf8');
  const recovery = await readFile(resolve('supabase/templates/recovery.html'), 'utf8');
  expect(confirmation).toContain('Tap the link to verify your email');
  expect(recovery).toContain('Tap the link to choose a new password');
  expect(recovery).toContain('The link works for 1 hour.');
});
