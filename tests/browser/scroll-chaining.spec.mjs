import { expect, test } from '@playwright/test';

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

test('Latest updates uses page scrolling in both directions in both views', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 700 });
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({
    json: route.request().method() === 'POST' ? {} : {
      cells: [], enabled: false, generatedAt: '2026-11-02T00:00:00Z',
      period: { scope: 'lifetime', since: '2026-08-09' }, schemaVersion: 2,
      thresholds: { cell: 2, total: 2 }, uniqueBrowsersEstimate: null
    }
  }));
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  await page.locator('#portal-directory > summary').click();
  await page.locator('#portal-news > summary').click();
  const feed = page.locator('.wiki-portal-updates-window');
  for (const name of ['Compact', 'Full']) {
    const control = page.getByRole('button', { name, exact: true });
    if (await control.getAttribute('aria-pressed') !== 'true') await control.click();
    await expect(control).toHaveAttribute('aria-pressed', 'true');
    await expect.poll(() => page.locator('#portal-news').evaluate(el => el.getAnimations().length)).toBe(0);
    await expect(feed).toHaveCSS('overflow-y', 'visible');
    await feed.evaluate(el => window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 100, behavior: 'instant' }));
    const box = await feed.boundingBox();
    await page.mouse.move(box.x + box.width / 2, box.y + 100);
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 240);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(before + 20);
    const down = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, -200);
    await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(down - 20);
    expect(await feed.evaluate(el => el.scrollTop)).toBe(0);
  }
});
