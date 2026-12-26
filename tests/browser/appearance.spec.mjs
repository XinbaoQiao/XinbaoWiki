import { expect, test } from '@playwright/test';

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

test.use({ userAgent: 'xinbaopedia-deployment-browser-qa/1' });
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({
    json: route.request().method() === 'POST' ? {} : {
      cells: [], enabled: false, schemaVersion: 2, uniqueBrowsersEstimate: null
    }
  }));
});

test.describe('touch appearance controls', () => {
  test.use({ hasTouch: true, isMobile: true });

  for (const [width, slug] of [[320, 'Qiao_Xinbao_zh'], [390, 'Xinbao_Qiao'], [820, 'Qiao_Xinbao_zh']]) {
    test('leave the reading area clear at ' + width + 'px', async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      await page.goto(base + '/wiki/' + slug + '/', { waitUntil: 'networkidle' });
      const bar = page.locator('.site-palette-switcher');
      const color = bar.locator('.site-palette-color-trigger');
      const wallpaper = bar.locator('.site-palette-custom');
      await expect(bar).toBeInViewport({ ratio: 1 });
      const rect = await bar.boundingBox();
      for (const selector of ['.wiki-logo', '.lang-toggle', '.wiki-topbar .wiki-search']) {
        const other = await page.locator(selector).boundingBox();
        expect(other.x + other.width <= rect.x || other.y >= rect.y + rect.height).toBe(true);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      await color.tap();
      const menu = bar.getByRole('listbox');
      await expect(menu).toBeInViewport({ ratio: 1 });
      await menu.getByRole('option', { name: 'Morning blue theme' }).tap();
      await expect(page.locator('html')).toHaveAttribute('data-site-palette', 'blue');
      await expect(menu).toBeHidden();
      await wallpaper.tap();
      const panel = page.locator('.site-custom-bg-panel');
      await expect(panel).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await page.locator('.wiki-body').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
      await expect(bar).not.toBeInViewport();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await expect(bar).toBeInViewport({ ratio: 1 });
    });
  }

  test('the homepage keeps the controls clear of the wordmark and search', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const response = await page.goto(base + '/', { waitUntil: 'networkidle' });
    const html = await response.text();
    expect(html).toContain('wiki-search-portal');
    expect(html).not.toContain('wiki-search-topbar');
    await expect(page.locator('.wiki-search')).toHaveCount(1);
    const bar = page.locator('.site-palette-switcher');
    await expect(bar).toBeInViewport({ ratio: 1 });
    const rect = await bar.boundingBox();
    const name = await page.locator('.wiki-portal-name').boundingBox();
    expect(rect.y + rect.height).toBeLessThanOrEqual(name.y);
    await bar.locator('.site-palette-custom').tap();
    await expect(page.locator('.site-custom-bg-panel')).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
    await page.locator('.wiki-portal-search input[role="combobox"]').tap();
    await expect(page.locator('.wiki-portal-search input[role="combobox"]')).toBeFocused();
    expect(errors).toEqual([]);
  });
});

test('updates keeps its header search without a portal search', async ({ page }) => {
  await page.goto(base + '/updates/', { waitUntil: 'networkidle' });
  await expect(page.locator('.wiki-search-topbar input[role="combobox"]')).toBeVisible();
  await expect(page.locator('.wiki-search-portal')).toHaveCount(0);
});

test('desktop retains the fixed palette and ocean controls', async ({ page }) => {
  await page.goto(base + '/wiki/Xinbao_Qiao/', { waitUntil: 'networkidle' });
  const bar = page.locator('.site-palette-switcher');
  await expect(bar).toHaveCSS('position', 'fixed');
  const start = await bar.boundingBox();
  await page.evaluate(() => window.scrollTo({ top: 550, behavior: 'instant' }));
  expect(await bar.boundingBox()).toEqual(start);
  await bar.locator('.site-palette-ocean').click();
  await expect(page.locator('.site-ocean-panel')).toBeInViewport({ ratio: 1 });
});
