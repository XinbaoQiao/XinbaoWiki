import fs from 'node:fs';
import { expect, test } from '@playwright/test';

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const endpoint = base + '/api/chat-with-xinbao/';
const index = base + '/search-index.json';

test.use({ userAgent: 'xinbaopedia-deployment-browser-qa/1' });
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route =>
    route.fulfill({ json: { enabled: false, cells: [] } }));
  await page.route(url => url.pathname === endpoint + 'complete/', route => route.fulfill({ json: { suggestion: '' } }));
});

for (const phone of [true, false]) {
  test.describe(phone ? 'Chinese phone' : 'English desktop', () => {
    const suffix = phone ? '_zh' : '';
    const wiki = slug => base + '/wiki/' + slug + suffix + '/';
    const other = slug => base + '/wiki/' + slug + (phone ? '' : '_zh') + '/';
    test.use({
      hasTouch: phone, isMobile: phone, reducedMotion: phone ? 'reduce' : 'no-preference',
      viewport: phone ? { width: 375, height: 812 } : { width: 1440, height: 960 }
    });

    test('filter survives paper, Back, reload and translation without extra history', async ({ page }) => {
      await page.goto(wiki('Publications'), { waitUntil: 'networkidle' });
      const filters = page.locator('.publication-years');
      const rows = page.locator('.publication-results tbody tr');
      const year = filters.getByRole('button', { name: '2026', exact: true });
      const initialLength = await page.evaluate(() => history.length);
      await year.click();
      await expect(rows).toHaveCount(3);
      await expect(page).toHaveURL(wiki('Publications') + '?year=2026');
      await expect(page.locator('.lang-toggle')).toHaveAttribute('href', other('Publications') + '?year=2026');
      expect(await page.evaluate(() => history.length)).toBe(initialLength);
      await rows.first().locator('a[href*="/wiki/"]').first().click();
      await expect(page.locator('article[data-page-type="publication"]')).toBeVisible();
      await page.goBack();
      await expect(year).toHaveAttribute('aria-pressed', 'true');
      await expect(rows).toHaveCount(3);
      await page.reload();
      await expect(rows).toHaveCount(3);
      await page.locator('.lang-toggle').click();
      await expect(page).toHaveURL(other('Publications') + '?year=2026');
      await expect(rows).toHaveCount(3);
      await filters.locator('button').first().click();
      await expect(rows).toHaveCount(7);
      await expect(page).toHaveURL(other('Publications'));
      await page.goto(wiki('Publications') + '?year=2099', { waitUntil: 'networkidle' });
      await expect(rows).toHaveCount(7);
      await expect(page.locator('.lang-toggle')).toHaveAttribute('href', other('Publications'));
    });

    test('CV and project anchors survive translation, article links stay in this document', async ({ page }) => {
      await page.goto(wiki('CV') + '#cv-publications', { waitUntil: 'networkidle' });
      const language = page.locator('a.lang-toggle:visible').first();
      await expect(language).toHaveAttribute('href', other('CV') + '#cv-publications');
      await language.click();
      await expect(page).toHaveURL(other('CV') + '#cv-publications');
      await expect(page.locator('#cv-publications')).toBeInViewport();
      await page.goto(wiki('DynFrs'), { waitUntil: 'networkidle' });
      await page.evaluate(() => { window.originalDocument = true; });
      const anchor = '#project-training-records';
      await page.locator('.entry-trail a[href$="' + anchor + '"]:visible').last().click();
      await expect(page.locator(anchor)).toBeInViewport();
      expect(await page.evaluate(() => window.originalDocument)).toBe(true);
      await expect(language).toHaveAttribute('href', other('Projects') + anchor);
      await language.click();
      await expect(page).toHaveURL(other('Projects') + anchor);
      await expect(page.locator(anchor)).toBeInViewport();
      await page.locator(anchor + ' .project-path a').first().click();
      await expect(page).toHaveURL(other('Data_Centric_Machine_Learning'));
      expect(await page.evaluate(() => window.originalDocument)).toBe(true);
    });

    test('first submit waits for the index and dismisses the keyboard', async ({ page }) => {
      let release;
      const gate = new Promise(resolve => { release = resolve; });
      await page.route(url => url.pathname === index, async route => { await gate; await route.continue(); });
      await page.goto(wiki('Research'), { waitUntil: 'networkidle' });
      const input = page.getByRole('combobox').first();
      try {
        await input.fill('EviCon');
        if (phone) await page.locator('.wiki-search-submit').tap();
        else await input.press('Enter');
        await expect(input).toHaveAttribute('aria-expanded', 'true');
      } finally { release(); }
      await expect(page).toHaveURL(wiki('EviCon'));
      await expect(input).not.toBeFocused();
    });

    test('opening the diagram at a detail keeps the detail visible and supports pan', async ({ page }) => {
      await page.goto(wiki('EviCon'), { waitUntil: 'networkidle' });
      const trigger = page.locator('.entry-figure-paper .entry-visual').first();
      await trigger.click();
      const dialog = page.locator('dialog[data-paper-image-dialog]');
      const image = dialog.locator('img');
      await image.evaluate(async img => {
        await img.decode();
        await Promise.all(img.closest('dialog').getAnimations().map(a => a.finished));
      });
      const box = await image.boundingBox();
      const position = { x: box.width * .79, y: box.height * .72 };
      if (phone) await image.tap({ position });
      else await image.click({ position });
      const frame = dialog.locator('[data-zoom]');
      await expect(frame).toBeVisible();
      expect(await image.evaluate(img => {
        const full = img.getBoundingClientRect();
        const view = img.closest('[data-zoom]').getBoundingClientRect();
        const x = full.x + full.width * .79, y = full.y + full.height * .72;
        return x >= view.left && x <= view.right && y >= view.top && y <= view.bottom;
      })).toBe(true);
      if (phone) {
        const x = await frame.evaluate(node => node.scrollLeft);
        await page.keyboard.press('ArrowLeft');
        await expect.poll(() => frame.evaluate(node => node.scrollLeft)).toBeLessThan(x);
      }
      await dialog.getByRole('button', { name: phone ? '适应窗口' : 'Fit to window' }).click();
      await expect(frame).toHaveCount(0);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(trigger).toBeFocused();
    });
  });
}

test('language follows the current tab home and persists through refresh', async ({ page }) => {
  await page.goto(base + '/wiki/CV_zh/', { waitUntil: 'networkidle' });
  await page.locator('.wiki-logo').click();
  const input = page.locator('.wiki-search-portal input');
  await expect(input).toHaveAttribute('placeholder', '搜索词条');
  await page.reload();
  await expect(input).toHaveAttribute('placeholder', '搜索词条');
  await expect(page.locator('.wiki-portal-primary a[href$="/Research_zh/"]')).toBeVisible();
  await page.locator('.wiki-search-language-seg button').first().click();
  await page.reload();
  await expect(input).toHaveAttribute('placeholder', 'Title or topic');
});

test('cancelled search and hidden selections never trigger delayed navigation', async ({ page }) => {
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await page.route(url => url.pathname === index, async route => { await gate; await route.continue(); });
  await page.goto(base + '/wiki/Research/', { waitUntil: 'networkidle' });
  const input = page.getByRole('combobox').first();
  try {
    await input.fill('EviCon');
    await input.press('Enter');
    await input.press('Escape');
    await input.fill('unlearning');
  } finally { release(); }
  const results = page.locator('.wiki-search-result');
  await expect(results.first()).toBeVisible();
  await input.press('ArrowUp');
  await expect(results.last()).toHaveAttribute('aria-selected', 'true');
  await input.press('Escape');
  await input.press('Enter');
  await expect(results.first()).toHaveAttribute('aria-selected', 'true');
  await expect(page).toHaveURL(base + '/wiki/Research/');
  await input.fill('');
  await page.locator('.wiki-search-submit').click();
  await expect(input).toBeFocused();
});

test('recovering from an unavailable service checks status without spending a turn', async ({ page }) => {
  let gets = 0, posts = 0;
  await page.route(url => url.pathname === endpoint, route => {
    if (route.request().method() === 'GET') gets++;
    else posts++;
    if (gets === 1) return route.fulfill({ status: 503, json: { error: 'Offline' } });
    return route.fulfill({ json: { limit: 10, remaining: 6, meta: { modelApiConfigured: true } } });
  });
  await page.goto(base + '/wiki/Research_zh/', { waitUntil: 'networkidle' });
  await page.locator('.chat-xinbao-trigger').click();
  const input = page.locator('.chat-xinbao-shell textarea');
  await expect(input).toBeDisabled();
  await expect(page.locator('.chat-xinbao-error')).toContainText('暂时');
  await page.locator('.chat-xinbao-retry').click();
  await expect(input).toBeEditable();
  await expect(page.locator('.chat-xinbao-error')).toHaveCount(0);
  expect([gets, posts]).toEqual([2, 0]);
});

test('a backgrounded chat catches up with the retry deadline without resending', async ({ page }) => {
  let posts = 0;
  await page.route(url => url.pathname === endpoint, route => {
    if (route.request().method() === 'GET') return route.fulfill({ json: { limit: 10, remaining: 6 } });
    posts++;
    return route.fulfill({ status: 429, headers: { 'Retry-After': '15' }, json: { remaining: 6 } });
  });
  await page.goto(base + '/wiki/Research/', { waitUntil: 'networkidle' });
  await page.locator('.chat-xinbao-trigger').click();
  const input = page.locator('.chat-xinbao-shell textarea');
  await input.fill('Compare the research areas');
  await page.locator('.chat-xinbao-shell button[type=submit]').click();
  const retry = page.locator('.chat-xinbao-retry');
  await expect(retry).toBeDisabled();
  await page.evaluate(() => {
    const now = Date.now();
    Date.now = () => now + 22000;
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.locator('.chat-xinbao-shell button[type=submit]')).toBeEnabled();
  await expect(input).toHaveValue('Compare the research areas');
  expect(posts).toBe(1);
});

const institutions = fs.readdirSync('wiki')
  .filter(file => file.endsWith('.md') && /^image: \/institutions\//m.test(fs.readFileSync('wiki/' + file, 'utf8')))
  .map(file => file.slice(0, -3));

for (const width of [375, 1440]) {
  test('delayed images preserve the reading position and original poster size at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    const bounds = element => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return [x, y, width, height];
    };
    async function holdImage(match, show, image, neighbors) {
      let release;
      const gate = new Promise(resolve => { release = resolve; });
      const handler = async route => {
        await gate;
        await route.continue();
      };
      await page.route(match, handler);
      try {
        await show();
        await expect(image).toBeVisible();
        expect(await image.evaluate(img => img.naturalWidth)).toBe(0);
        const measure = () => Promise.all([image, ...neighbors].map(item => item.evaluate(bounds)));
        const before = await measure();
        release();
        await image.evaluate(img => img.decode());
        const after = await measure();
        for (const [i, box] of before.entries()) {
          expect(box[2]).toBeGreaterThan(30);
          expect(box[3]).toBeGreaterThan(0);
          box.forEach((value, j) => expect(Math.abs(after[i][j] - value)).toBeLessThan(1));
        }
      } finally {
        release();
        await page.unroute(match, handler);
      }
    }

    const facts = page.locator('.wiki-article-facts');
    expect(institutions.length).toBeGreaterThan(0);
    for (const slug of institutions) {
      await holdImage('**/institutions/**', async () => {
        await page.goto(base + '/wiki/' + slug + '/', { waitUntil: 'domcontentloaded' });
        if (width < 1101) await facts.locator('summary').click();
        await expect(facts.locator('table').first()).toBeVisible();
      }, facts.locator('.wiki-infobox-image > img'), [facts.locator('table').first()]);
    }

    await page.goto(base + '/wiki/DynFrs/');
    const gallery = page.locator('.entry-figure-paper');
    await gallery.locator('.entry-thumbnails button').last().click();
    const dialog = page.locator('[data-paper-image-dialog]');
    const poster = dialog.locator('img');
    await holdImage('**/poster.webp', async () => {
      await gallery.locator('.entry-visual').click();
      await expect(dialog).toBeVisible();
      // Measure the image independently of the intentional dialog opening animation.
      await dialog.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
    }, poster, [dialog, dialog.locator('header')]);
    await dialog.getByRole('button', { name: 'Original size' }).click();
    expect(await poster.evaluate(img => img.clientWidth)).toEqual(await poster.evaluate(img => img.naturalWidth));
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });
}
