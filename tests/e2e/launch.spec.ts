import { expect, test } from '@playwright/test';

test('T-SETUP-4 launches Welcome at phone size', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Learn smarter. Grow further.' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Create account' })).toBeVisible();
});
