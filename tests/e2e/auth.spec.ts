import { randomUUID } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { expect, test } from '@playwright/test';

const projectUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const testPassword = process.env.SEED_TEST_PASSWORD;

test('T-E2E-1 creates a learner and logs in to S6', async ({ page }) => {
  expect(projectUrl).toBeTruthy();
  expect(serviceRoleKey).toBeTruthy();
  expect(testPassword).toBeTruthy();
  const admin = createClient(projectUrl!, serviceRoleKey!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const id = randomUUID();
  const email = `test-only-${id}@example.test`;
  const name = `TEST ONLY ${id.slice(0, 8)}`;

  try {
    await page.goto('/signup');
    await page.getByLabel('Name').fill(name);
    await page.getByLabel('Email').fill(email);
    await page.getByLabel('Password', { exact: true }).fill(testPassword!);
    await page.getByLabel('Confirm password').fill(testPassword!);
    await page.getByLabel('Grade').selectOption('10');
    await page.getByLabel('Age group').selectOption('18 or older');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Create account' }).click();
    try {
      await expect(
        page.getByText('Check your email and tap the link to verify your account.'),
      ).toBeVisible();
    } catch {
      const alerts = (await page.getByRole('alert').allInnerTexts()).join(' ');
      throw new Error(`Sign-up did not complete: ${alerts || 'no validation message shown'}`);
    }

    await page.goto('/log-in');
    await page.getByLabel('Email').fill('thando.m@example.com');
    await page.getByLabel('Password', { exact: true }).fill(testPassword!);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('heading', { name: 'Hello, Thando!' })).toBeVisible();
  } finally {
    const learner = await admin
      .from('learners')
      .select('id')
      .eq('display_name', name)
      .maybeSingle();
    if (learner.data?.id) await admin.auth.admin.deleteUser(learner.data.id);
  }
});
