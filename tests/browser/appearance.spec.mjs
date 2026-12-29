import { expect, test } from '@playwright/test';

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

test.use({ userAgent: 'xinbaopedia-deployment-browser-qa/1' });
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({
    json: route.request().method() === 'POST' ? {} : {
      cells: [], enabled: true, generatedAt: '2026-11-02T00:00:00Z',
      period: { scope: 'lifetime', since: '2026-08-09' }, schemaVersion: 2,
      thresholds: { cell: 2, total: 2 }, uniqueBrowsersEstimate: null
    }
  }));
});

for (const [width, language] of [[1440, 'en'], [1440, 'zh'], [768, 'en'], [390, 'en'], [320, 'zh']]) {
  const touch = width < 720;
  test.describe('article search ' + language + ' at ' + width + 'px', () => {
    test.use({ hasTouch: touch, isMobile: touch, viewport: { width, height: 844 } });

    test('the first result receives the pointer above the article', async ({ page }) => {
      const suffix = language === 'zh' ? '_zh' : '';
      if (!touch) {
        await page.addInitScript(() => localStorage.setItem('xinbaopedia-character-ocean', JSON.stringify({ style: 'ascii' })));
      }
      await page.goto(base + '/wiki/index' + suffix + '/', { waitUntil: 'networkidle' });
      if (!touch) await expect(page.locator('html')).toHaveAttribute('data-site-character-ocean', 'ascii');
      const input = page.locator('.wiki-search-topbar input[role="combobox"]');
      await input.fill(language === 'zh' ? '机器遗忘' : 'Machine Unlearning');
      const result = page.locator('.wiki-search-result').first();
      const target = base + '/wiki/Machine_Unlearning' + suffix + '/';
      await expect(result).toHaveAttribute('href', target);
      const excerpts = page.locator('.wiki-search-result-excerpt');
      const snippets = await excerpts.evaluateAll(nodes => nodes.map(node => {
        const copy = node.cloneNode(true);
        copy.querySelector('.wiki-search-result-meta').remove();
        return copy.textContent.trim();
      }));
      expect(snippets).not.toContainEqual(expect.stringMatching(/^(?:·|…|参见|See also)/));
      if (language === 'zh') {
        const related = page.locator('.wiki-search-result[href$="/wiki/Fairness_and_Robustness_zh/"]');
        await expect(related.locator('.wiki-search-result-excerpt')).toHaveText(/^[^。·]+机器遗忘[^。]+。$/);
      }
      await expect.poll(() => result.evaluate(link => {
        const rect = link.getBoundingClientRect();
        return link.contains(document.elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2));
      })).toBe(true);
      if (touch) await result.tap();
      else await result.click();
      await expect(page).toHaveURL(url => url.pathname === target);
      await expect(page.locator('.wiki-page')).toHaveAttribute('data-page-slug', 'Machine_Unlearning' + suffix);
    });
  });
}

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
    const language = await page.locator('.wiki-search-language-seg').boundingBox();
    expect(language.y).toBeGreaterThanOrEqual(name.y + name.height);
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

for (const width of [320, 390, 768, 1440]) {
  test('encyclopedia wordmark, bilingual search and disclosures at ' + width + 'px', async ({ page }) => {
    await page.setViewportSize({ width, height: width === 320 ? 670 : 844 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(base + '/', { waitUntil: 'networkidle' });
    const languages = page.locator('.wiki-search-language-seg');
    const search = page.locator('.wiki-portal-search input[role=combobox]');
    for (const lang of ['en', 'zh']) {
      const zh = lang === 'zh';
      if (zh) {
        await languages.getByRole('button', { name: '中文' }).focus();
        await page.keyboard.press('Enter');
      }
      await expect(page.locator('html')).toHaveAttribute('lang', zh ? 'zh-CN' : 'en');
      await expect(languages.locator('[aria-pressed=true]')).toHaveText(zh ? '中文' : 'EN');
      await expect(page.locator('.wiki-portal-portrait, .wiki-portal-bio, .wiki-portal-profile-links')).toHaveCount(0);
      await expect(page.locator('.wiki-portal-search input')).toBeVisible();
      const primary = page.locator('.wiki-portal-primary a');
      expect(await primary.evaluateAll(links => links.every(a => getComputedStyle(a, '::before').content === 'none'))).toBe(true);
      const destinations = zh ? ['Qiao_Xinbao_zh', 'Research_zh', 'Publications_zh', 'CV_zh'] : ['Xinbao_Qiao', 'Research', 'Publications', 'CV'];
      await expect(primary).toHaveCount(destinations.length);
      for (const [index, slug] of destinations.entries()) {
        await expect(primary.nth(index)).toBeInViewport();
        await expect(primary.nth(index)).toHaveAttribute('href', base + '/wiki/' + slug + '/');
      }
      const rows = await primary.evaluateAll(links => links.map(a => a.getBoundingClientRect().top));
      expect(new Set(rows).size).toBe(1);
      await expect(page.locator('.wiki-portal-disclosures > details[open]')).toHaveCount(0);
      await expect(page.locator('.wiki-portal-search button[type=submit]')).toHaveText(zh ? '搜索' : 'Search');
      expect(await page.evaluate(() => {
        const rect = q => document.querySelector(q).getBoundingClientRect();
        const aligned = (a, b) => ['left', 'right'].every(side => Math.abs(rect(a)[side] - rect(b)[side]) <= 1);
        return rect('.wiki-portal-name').bottom <= rect('.wiki-portal-primary').top &&
          rect('.wiki-portal-primary').bottom <= rect('.wiki-portal-search input').top &&
          ['#portal-news', '#portal-directory > summary', '#portal-activity'].every(q => aligned(q, '.wiki-portal-search')) &&
          (innerWidth > 720 || aligned('.wiki-search-language-seg', '.wiki-search-portal')) &&
          Math.abs(rect('#portal-news').left + rect('#portal-news').width / 2 - rect('.wiki-portal-primary').left - rect('.wiki-portal-primary').width / 2) <= 1 &&
          rect('.wiki-search-language-seg').bottom <= rect('#portal-news').top &&
          (document.querySelector('.wiki-home-scroll-intro').inert ||
            rect('#portal-activity').bottom <= rect('.wiki-home-scroll-intro-link').top) &&
          document.documentElement.scrollWidth <= innerWidth + 1;
      })).toBe(true);
    }
    await search.fill('Machine Unlearning');
    await expect(page.locator('.wiki-search-result').first()).toHaveAttribute('href', base + '/wiki/Machine_Unlearning_zh/');
    await search.fill('机器遗忘');
    await expect(page.locator('.wiki-search-result[href="' + base + '/wiki/Machine_Unlearning_zh/"]')).toBeVisible();
    await languages.getByRole('button', { name: 'EN', exact: true }).click();
    await expect(search).toHaveAttribute('aria-expanded', 'false');
    await page.locator('.wiki-portal-name-button').click();
    await expect(search).toBeHidden();
    await expect(languages).toBeHidden();
    await expect(page.locator('.wiki-portal-primary')).toBeHidden();
    await page.locator('.wiki-portal-name-button').click();
    await expect(search).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test('bilingual search keeps long titles and keyboard selection in view', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 620 });
  await page.goto(base + '/', { waitUntil: 'networkidle' });
  const input = page.locator('.wiki-search input');
  await input.fill('机器遗忘');
  const results = page.locator('.wiki-search-result');
  await expect(results.first()).toHaveAttribute('href', base + '/wiki/Machine_Unlearning/');
  await input.fill('unlearning');
  await expect(results.first().locator('mark').first()).toBeVisible();
  await expect(page.locator('.wiki-home-scroll-intro')).toBeHidden();
  expect(await results.evaluateAll(rows => rows.every(row => row.scrollWidth <= row.clientWidth + 1))).toBe(true);
  await input.press('ArrowUp');
  await expect(results.last()).toHaveAttribute('aria-selected', 'true');
  await expect.poll(() => results.last().evaluate(row => {
    const box = row.getBoundingClientRect();
    const list = row.parentElement.getBoundingClientRect();
    return box.top >= list.top - 1 && box.bottom <= list.bottom + 1;
  })).toBe(true);
  await input.press('Escape');
  await expect(input).toHaveValue('unlearning');
  await expect(input).toHaveAttribute('aria-expanded', 'false');
  await input.fill('qzzzzzq');
  await expect(page.getByText('No matching pages')).toBeVisible();
});
