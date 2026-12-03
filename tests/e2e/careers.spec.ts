import { createClient } from '@supabase/supabase-js';
import { expect, test } from '@playwright/test';

const projectUrl = process.env.SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const password = process.env.SEED_TEST_PASSWORD;

test('T-E2E-5 searches careers and creates a career-linked goal', async ({ page }) => {
  test.setTimeout(90_000);
  expect(projectUrl).toBeTruthy();
  expect(serviceRoleKey).toBeTruthy();
  expect(password).toBeTruthy();
  const admin = createClient(projectUrl!, serviceRoleKey!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const title = `TEST ONLY E2E career goal ${Date.now()}`;
  try {
    await page.goto('/login');
    await page.getByLabel('Email').fill('naledi.k@example.com');
    await page.getByLabel('Password', { exact: true }).fill(password!);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('heading', { name: 'Hello, Naledi K!' })).toBeVisible();
    await page.goto('/careers');
    await page.getByPlaceholder('Search careers or interests').fill('software');
    await page.getByRole('link', { name: 'Learn more about TEST ONLY Software Developer' }).click();
    await page.getByRole('button', { name: 'Create goal' }).click();
    await expect(page.getByLabel('Goal title')).toHaveValue(
      'Prepare for TEST ONLY Software Developer',
    );
    await page.getByLabel('Goal title').fill(title);
    await page.getByRole('combobox', { name: /^Topic/ }).selectOption({
      label: 'TEST ONLY Solving linear equations',
    });
    await page.getByLabel('Target score').selectOption('80');
    const target = new Date();
    target.setDate(target.getDate() + 30);
    await page
      .getByLabel('Target date')
      .fill(
        `${target.getFullYear()}-${String(target.getMonth() + 1).padStart(2, '0')}-${String(target.getDate()).padStart(2, '0')}`,
      );
    await page.getByRole('button', { name: 'Save goal' }).click();
    await expect(page.getByText(title)).toBeVisible();
    await expect(page.getByText('Career: TEST ONLY Software Developer')).toBeVisible();
  } finally {
    await admin.from('goals').delete().eq('title', title);
  }
});
