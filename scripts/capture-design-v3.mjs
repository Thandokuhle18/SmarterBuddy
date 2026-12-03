import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

const outputDirectory = resolve('docs/designs/v3');
await mkdir(outputDirectory, { recursive: true });

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const [width, height] of [
    [360, 800],
    [1280, 800],
  ]) {
    await page.setViewportSize({ width, height });
    for (const [screen, route, title] of [
      ['welcome', '/', 'Learn smarter. Grow further.'],
      ['design', '/__design', 'Keep building your skills.'],
    ]) {
      await page.goto(`http://127.0.0.1:5173${route}`, { waitUntil: 'networkidle' });
      if (screen === 'welcome') await page.getByRole('heading', { name: title }).waitFor();
      else await page.locator('.app-shell__main').waitFor();
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: resolve(outputDirectory, `${screen}-${width}x${height}.png`),
        animations: 'disabled',
      });
    }
  }
} finally {
  await browser.close();
}
