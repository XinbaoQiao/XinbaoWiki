import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const qaDirectory = path.resolve('.cache/updates-qa');
fs.mkdirSync(qaDirectory, { recursive: true });
let screenshotsAvailable = true;

const updateDates = {
  en: ['Dec 2026', 'Oct 2026', 'Sep 2026', 'Aug 2026', 'Apr 2026', 'Dec 2025', 'Nov 2025', 'Jun 2025', 'Jan 2025', 'Sep 2022', 'Jul 2022'],
  zh: ['2026年12月', '2026年10月', '2026年9月', '2026年8月', '2026年4月', '2025年12月', '2025年11月', '2025年6月', '2025年1月', '2022年9月', '2022年7月']
};

// Content/layout QA has no live analytics dependency. Match the real v2 path,
// including any configured base path and the production trailing slash.
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const activityPath = `${basePath}/api/site-activity/v2/`;
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname === activityPath, route => {
    if (route.request().method() === 'POST') {
      return route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    }
    return route.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify({
        cells: [], enabled: false, generatedAt: '2026-10-19T03:00:00Z',
        period: { scope: 'lifetime', since: '2026-08-09' }, schemaVersion: 2,
        thresholds: { cell: 2, total: 2 }, uniqueBrowsersEstimate: null
      })
    });
  });
});

test.describe('Research guide touch navigation', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  for (const suffix of ['', '_zh']) {
    test(`area to paper and back to its project in ${suffix ? 'Chinese' : 'English'}`, async ({ page }) => {
      const wiki = slug => basePath + '/wiki/' + slug + suffix + '/';
      const project = wiki('Projects') + '#project-training-records';
      const tap = async (container, href) => {
        await page.locator(container + ' a[href="' + href + '"]').first().tap({ timeout: 9000 });
        await expect(page).toHaveURL(new URL(href, page.url()).href);
        await expectNoPageOverflow(page);
      };
      await page.goto(wiki('Data_Centric_Machine_Learning'));
      await tap('.wiki-research-stage strong', wiki('Data_Selection'));
      await tap('.topic-path', project);
      await expect(page.locator('#project-training-records')).toBeInViewport();
      await tap('.wiki-body', wiki('DynFrs'));
      await tap('.entry-trail', project);
      await expect(page.locator('#project-training-records')).toBeInViewport();
      await tap('.wiki-footer', wiki('index'));
    });
  }
});

async function expectResourceAlignment(links) {
  expect(await links.count()).toBeGreaterThan(0);
  const errors = await links.evaluateAll(items => items.flatMap(link => {
    const icon = link.querySelector('svg').getBoundingClientRect();
    const box = link.getBoundingClientRect();
    const text = [...link.childNodes].find(n => n.nodeType === Node.TEXT_NODE && n.textContent.trim());
    const centerY = rect => rect.top + rect.height / 2;
    if (!text) {
      const dx = (box.left + box.right - icon.left - icon.right) / 2;
      return Math.abs(dx) > 1 || Math.abs(centerY(box) - centerY(icon)) > 1 ? [link.href] : [];
    }
    const range = document.createRange();
    range.selectNodeContents(text);
    const label = range.getBoundingClientRect();
    return Math.abs(centerY(icon) - centerY(label)) > 1.6 || icon.right > label.left || label.right > box.right + 1
      ? [link.textContent] : [];
  }));
  expect(errors).toEqual([]);
}

async function captureScreenshot(target, filename) {
  if (!screenshotsAvailable) return;
  try {
    await target.screenshot({ path: path.join(qaDirectory, filename), timeout: 10_000 });
  } catch (error) {
    screenshotsAvailable = false;
    console.warn(`Screenshot path unavailable; DOM and interaction checks continue: ${error.message}`);
  }
}

function captureErrors(page) {
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('requestfailed', request => errors.push(`${request.method()} ${request.url()}: ${request.failure()?.errorText}`));
  return errors;
}

async function expectNoPageOverflow(page) {
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
}

for (const width of [1440, 390, 320]) {
  test(`Latest Updates: collapse reset, wider view, four-year window and paper order at ${width}px`, async ({ page }) => {
    const errors = captureErrors(page);
    await page.setViewportSize({ width, height: 1000 });
    await page.clock.setFixedTime(new Date('2026-12-18T03:00:00Z'));
    await page.goto('/', { waitUntil: 'networkidle' });
    const news = page.locator('#portal-news');
    const newsSummary = page.locator('#portal-news > summary');
    await expect(newsSummary.locator('time')).toHaveText(updateDates.en[0]);
    await expect(newsSummary.locator('time')).toHaveAttribute('datetime', '2026-12-17');
    await newsSummary.click();
    await expect(newsSummary).not.toContainText(/past 4 years/i);
    await expect.poll(() => news.evaluate(parent => {
      const heading = parent.querySelector('summary').getBoundingClientRect();
      const actions = parent.querySelectorAll('.wiki-portal-view-switcher :is(button,a)');
      return [...actions].every(el => {
        const button = el.getBoundingClientRect();
        return button.height >= 43.9 && button.left >= heading.right - 1 &&
          Math.abs(button.top + button.height / 2 - heading.top - heading.height / 2) <= 1;
      });
    })).toBe(true);
    await expect(news).toHaveAttribute('data-updates-view', 'compact');
    const rows = page.locator('.wiki-portal-news-list > li');
    await expect(rows.locator('time')).toHaveText(updateDates.en.slice(0, 9));
    await expect(page.locator('#portal-news time[datetime^="2022-"]')).toHaveCount(0);
    const disclosures = page.locator('#portal-news [data-paper-acceptance]');
    await expect(disclosures).toHaveCount(5);
    const currentAcceptance = rows.filter({ has: page.locator('time[datetime="2026-12-17"]') });
    const currentPreview = currentAcceptance.locator('[data-paper-acceptance]');
    await expect(currentAcceptance.locator('time')).toHaveText(updateDates.en[0]);
    await expect(rows.locator('time[datetime="2026-08-01"]')).toHaveText(updateDates.en[3]);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(currentPreview.locator('summary')).toContainText('View first pages (2)');
    await expect(currentPreview.locator('summary')).not.toContainText('Camera-Ready');
    await expect(currentPreview.locator('img')).toHaveCount(2);
    await expect(currentPreview.locator('img').first()).toHaveAttribute('src', /\/papers\/dwb-iclr-2027\/camera-ready-first-page\.webp$/);
    await expect(currentPreview.locator('img').last()).toHaveAttribute('src', /\/papers\/evicon-iclr-2027\/first-page\.webp$/);
    await expect(currentPreview.getByRole('link', { name: /^EviCon:/ })).toHaveAttribute('href', /\/wiki\/EviCon\/$/);
    await expect(currentPreview.locator('[data-paper-slug="EviCon"] figcaption')).not.toContainText('Camera-Ready');
    await expect(currentPreview.locator('a[href$=".pdf"]')).toHaveCount(0);
    await expect(page.locator('#portal-news [data-paper-acceptance][open]')).toHaveCount(1);
    // srcset may serve a 720px thumbnail; check that it decodes and that the full source retains its declared resolution.
    const latestAcceptance = rows.filter({ has: page.locator('time[datetime="2026-09"]') });
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await latestAcceptance.locator('summary').click();
    await latestAcceptance.locator('img').scrollIntoViewIfNeeded();
    await expect.poll(() => latestAcceptance.locator('img').evaluate(element => element.complete && element.naturalWidth > 0 && Number(element.getAttribute('width')) >= 1200)).toBe(true);
    if (width === 1440) {
      await latestAcceptance.scrollIntoViewIfNeeded();
      await captureScreenshot(page.locator('#portal-news'), 'homepage-latest-acceptance-default.png');
    }
    await latestAcceptance.locator('summary').click();
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await latestAcceptance.locator('summary').click();

    const iclr = rows.filter({ has: page.locator('time[datetime="2025-01"]') });
    const toggle = iclr.locator('[data-paper-acceptance] > summary');
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(iclr.locator('[data-paper-acceptance]')).toHaveAttribute('open', '');
    const figures = iclr.locator('figure');
    await expect(figures).toHaveCount(2);
    const geometry = await figures.evaluateAll(elements => elements.map(element => {
      const rect = element.getBoundingClientRect();
      return { slug: element.dataset.paperSlug, left: rect.left, top: rect.top, width: rect.width };
    }));
    expect(geometry.map(item => item.slug)).toEqual(['Hessian_Free_Online_Certified_Unlearning', 'DynFrs']);
    expect(geometry[0].top).toBeLessThan(geometry[1].top);
    expect(Math.abs(geometry[0].left - geometry[1].left)).toBeLessThanOrEqual(1);
    expect(await iclr.locator('[role="region"]').evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
    for (const image of await iclr.locator('img').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(element => element.complete && element.naturalWidth > 0 && Number(element.getAttribute('width')) >= 1200)).toBe(true);
      expect(await image.evaluate(element => Math.abs(element.width / element.height - element.naturalWidth / element.naturalHeight))).toBeLessThan(.01);
    }
    // Transformed ancestors can put a CSS-pixel boundary just below its integer value.
    expect((await toggle.boundingBox()).height).toBeGreaterThanOrEqual((width <= 760 ? 44 : 26) - .1);
    const spacing = await iclr.evaluate(element => {
      const details = element.querySelector('[data-paper-acceptance]');
      const figure = details.querySelector('figure');
      return {
        rowHeight: element.getBoundingClientRect().height,
        summaryHeight: details.querySelector('summary').getBoundingClientRect().height,
        imageToCaption: figure.querySelector('figcaption').getBoundingClientRect().top - figure.querySelector('img').getBoundingClientRect().bottom,
        galleryPadding: getComputedStyle(details.querySelector('[role="region"]')).padding
      };
    });
    fs.writeFileSync(path.join(qaDirectory, `compact-after-${width}.json`), JSON.stringify(spacing, null, 2));
    await expectNoPageOverflow(page);
    await iclr.locator('[role="region"]').evaluate(element => { element.scrollLeft = 0; });
    if (width === 1440) {
      await toggle.evaluate(element => element.blur());
      await iclr.scrollIntoViewIfNeeded();
      await captureScreenshot(page.locator('#portal-news'), 'homepage-paper-previews.png');
    }
    // Closing the entire feed discards manual paper states, including a closed newest preview.
    await currentPreview.locator('summary').click();
    await expect(currentPreview).not.toHaveAttribute('open', '');
    await newsSummary.click();
    await expect(news).not.toHaveAttribute('open', '');
    await expect(page.locator('#portal-news [data-paper-acceptance][open]')).toHaveCount(1);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await expect(iclr.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await newsSummary.click();
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');

    // The homepage-wide collapse control uses the same reset path.
    await latestAcceptance.locator('summary').click();
    await toggle.click();
    await page.getByRole('button', { name: 'Collapse homepage sections', exact: true }).click();
    await expect(news).not.toHaveAttribute('open', '');
    await expect(page.locator('#portal-news [data-paper-acceptance][open]')).toHaveCount(1);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await expect(iclr.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await newsSummary.click();
    await latestAcceptance.locator('summary').click();

    const compactWidth = (await news.boundingBox()).width;
    const compactImageWidth = (await latestAcceptance.locator('img').boundingBox()).width;
    const viewControls = page.getByRole('group', { name: 'Updates view', exact: true });
    const detailedButton = viewControls.getByRole('button', { name: 'Full', exact: true });
    await detailedButton.focus();
    await page.keyboard.press('Enter');
    await expect(detailedButton).toHaveAttribute('aria-pressed', 'true');
    await expect(news).toHaveAttribute('open', '');
    await expect(news).toHaveAttribute('data-updates-view', 'detailed');
    await expect(rows.locator('time')).toHaveText(updateDates.en.slice(0, 9));
    const detailedWidth = (await news.boundingBox()).width;
    const currentActive = currentPreview.locator('figure:not([hidden])');
    await expect(currentPreview.locator('[data-paper-navigation]')).toHaveCount(0);
    await expect(latestAcceptance.locator('[data-paper-navigation]')).toHaveCount(0);
    const carousel = currentAcceptance.locator('[data-paper-announcement] [data-paper-navigation]');
    await expect(carousel).toBeVisible();
    const galleryId = await currentPreview.locator('[role="region"]').getAttribute('id');
    for (const button of await carousel.getByRole('button').all()) {
      await expect(button).toHaveAttribute('aria-controls', galleryId);
    }
    const title = currentAcceptance.locator('[data-paper-announcement] a');
    await expect(title).toHaveText(/accepted at ICLR 2027/i);
    const [titleRect, firstControl, carouselRect] = await Promise.all([
      title.boundingBox(), carousel.getByRole('button').first().boundingBox(), carousel.boundingBox()
    ]);
    if (width === 1440) {
      expect(carouselRect.x).toBeGreaterThan(titleRect.x + titleRect.width);
      expect(Math.abs(titleRect.y + titleRect.height / 2 - carouselRect.y - carouselRect.height / 2)).toBeLessThan(1);
    } else {
      expect(firstControl.height).toBeGreaterThanOrEqual(43.9);
      const overview = await currentPreview.locator('summary').boundingBox();
      expect(overview.x + overview.width).toBeLessThanOrEqual(carouselRect.x);
      expect(Math.abs(overview.y - carouselRect.y)).toBeLessThan(1);
      expect(carouselRect.x + carouselRect.width).toBeLessThanOrEqual(width + 1);
      expect(titleRect.y + titleRect.height <= carouselRect.y + 1 || titleRect.x + titleRect.width <= carouselRect.x).toBe(true);
    }
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCSS('object-fit', 'contain');
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'Decentralized_Free_Support_Wasserstein_Barycenter');
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText(/gossip/i);
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCount(1);
    await expect(currentActive.locator('[data-paper-supporting-images] img')).toHaveCount(3);
    await currentAcceptance.getByRole('button', { name: 'Next paper', exact: true }).click();
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'EviCon');
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText('ARBITER');
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCount(1);
    await expect(currentActive.locator('[data-paper-supporting-images] img')).toHaveCount(3);
    await expect(currentActive.locator('[data-paper-image="first-page"] img')).not.toHaveAttribute('alt', /Camera-Ready/i);
    await currentAcceptance.getByRole('button', { name: 'Previous paper', exact: true }).click();
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'Decentralized_Free_Support_Wasserstein_Barycenter');
    const latestFirstPage = latestAcceptance.locator('[data-paper-image="first-page"] img');
    const detailedImageWidth = (await latestFirstPage.boundingBox()).width;
    if (width === 1440) {
      const profileWidth = (await page.locator('.wiki-portal-hero').boundingBox()).width;
      expect(compactWidth).toBeCloseTo(profileWidth, 0);
      const availableWidth = (await page.locator('.wiki-main').boundingBox()).width;
      expect(detailedWidth).toBeCloseTo(Math.min(1084, availableWidth), 0);
      expect(detailedWidth).toBeGreaterThan(compactWidth);
    }
    expect(detailedImageWidth).toBeGreaterThan(compactImageWidth * (width >= 1024 ? 1 : 1.1));
    expect((await detailedButton.boundingBox()).height).toBeGreaterThanOrEqual((width <= 760 ? 44 : 30) - .1);
    const latestHighlight = latestAcceptance.locator('[data-paper-highlight]');
    await expect(latestHighlight).toContainText('random or insufficient evidence');
    await latestHighlight.locator('[data-paper-image="framework"]').scrollIntoViewIfNeeded();
    await latestHighlight.locator('[data-paper-supporting-images]').scrollIntoViewIfNeeded();
    await expect(latestHighlight.locator('img')).toHaveCount(4);
    await expect.poll(() => latestHighlight.locator('img').evaluateAll(elements => elements.every(element => element.complete && element.naturalWidth > 0 && Number(element.getAttribute('width')) >= 800))).toBe(true);
    await expect(latestAcceptance.locator('figcaption')).toHaveCount(0);
    const overviewGeometry = await latestAcceptance.locator('[data-paper-slug]').evaluate(element => {
      const rect = target => {
        const box = target.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width };
      };
      return { page: rect(element.querySelector('[data-paper-image="first-page"]')), highlight: rect(element.querySelector('[data-paper-highlight]')) };
    });
    if (width > 760) {
      expect(overviewGeometry.highlight.left).toBeGreaterThan(overviewGeometry.page.right + 12);
      expect(Math.abs(overviewGeometry.highlight.top - overviewGeometry.page.top)).toBeLessThan(1);
      expect(Math.abs(overviewGeometry.highlight.bottom - overviewGeometry.page.bottom)).toBeLessThan(2);
    } else {
      expect(overviewGeometry.highlight.top).toBeGreaterThan(overviewGeometry.page.bottom);
      expect(Math.abs(overviewGeometry.highlight.left - overviewGeometry.page.left)).toBeLessThan(1);
    }
    if (width === 1440 || width === 320) {
      await latestAcceptance.scrollIntoViewIfNeeded();
      await captureScreenshot(news, `homepage-overview-${width}.png`);
    }
    await latestAcceptance.locator('summary').click();
    await toggle.click();
    const activeFigure = iclr.locator('figure:not([hidden])');
    await expect(activeFigure).toHaveCount(1);
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText('trajectory statistics');
    const previousPaper = iclr.getByRole('button', { name: 'Previous paper', exact: true });
    const nextPaper = iclr.getByRole('button', { name: 'Next paper', exact: true });
    await expect(previousPaper).toBeDisabled();
    await expect(iclr.locator('output')).toHaveText('1 / 2');
    await nextPaper.focus();
    await page.keyboard.press('Enter');
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'DynFrs');
    await expect(iclr.locator('output')).toHaveText('2 / 2');
    await expect(nextPaper).toBeDisabled();
    await expect(previousPaper).toBeEnabled();
    await expect(activeFigure.locator('[data-paper-image="first-page"] img')).toHaveAttribute('src', /\/papers\/dynfrs\/camera-ready-first-page\.webp$/);
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText('lazy tags');
    await expect(activeFigure.locator('[data-paper-image="poster"] img')).toHaveAttribute('src', /\/papers\/dynfrs\/poster-preview\.webp$/);
    await expect(activeFigure.locator('[data-paper-supporting-images] img')).toHaveCount(3);
    await expect.poll(() => iclr.locator('[data-paper-acceptance]').evaluate(el => el.getAnimations().length)).toBe(0);
    await activeFigure.locator('[data-paper-image="poster"] img').scrollIntoViewIfNeeded();
    await expect(activeFigure.locator('[data-paper-image="poster"] img')).toBeInViewport();
    await expect.poll(() => activeFigure.locator('[data-paper-image="poster"] img').evaluate(element => element.complete && element.naturalWidth > 0 && Number(element.getAttribute('width')) >= 800)).toBe(true);
    await previousPaper.click();
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
    await nextPaper.click();
    await expectNoPageOverflow(page);
    fs.writeFileSync(path.join(qaDirectory, `updates-views-${width}.json`), JSON.stringify({
      compactWidth, detailedWidth, compactImageWidth, detailedImageWidth, overviewGeometry
    }, null, 2));
    if (width === 1440 || width === 320) {
      await toggle.evaluate(element => element.blur());
      await iclr.scrollIntoViewIfNeeded();
      await captureScreenshot(news, width === 1440 ? 'homepage-detailed-paper-previews.png' : 'homepage-detailed-mobile.png');
    }
    await newsSummary.click();
    await expect(news).not.toHaveAttribute('open', '');
    await expect.poll(async () => Math.abs((await news.boundingBox()).width - compactWidth)).toBeLessThanOrEqual(1);
    await newsSummary.click();
    await expect(news).toHaveAttribute('data-updates-view', 'compact');
    await expect(viewControls.getByRole('button', { name: 'Compact', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#portal-news [data-paper-acceptance][open]')).toHaveCount(1);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await expect(iclr.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await viewControls.getByRole('button', { name: 'Full', exact: true }).click();
    await toggle.click();
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
    await expect(iclr.locator('output')).toHaveText('1 / 2');
    await expect(previousPaper).toBeDisabled();
    await toggle.click();
    await viewControls.getByRole('button', { name: 'Compact', exact: true }).click();
    expect(Math.abs((await news.boundingBox()).width - compactWidth)).toBeLessThanOrEqual(1);
    await page.getByRole('group', { name: 'Page language', exact: true }).getByRole('button', { name: '中文', exact: true }).click();
    await expect(newsSummary).toContainText('9 条动态');
    await expect(newsSummary).not.toContainText('近四年');
    await expect(newsSummary.locator('time')).toHaveText(updateDates.zh[0]);
    await expect(rows.locator('time')).toHaveText(updateDates.zh.slice(0, 9));
    const chineseViewControls = page.getByRole('group', { name: '动态视图', exact: true });
    await expect(chineseViewControls.getByRole('button', { name: '紧凑', exact: true })).toHaveAttribute('aria-pressed', 'true');
    await chineseViewControls.getByRole('button', { name: '详细', exact: true }).click();
    await expect(news).toHaveAttribute('data-updates-view', 'detailed');
    await expect(rows.locator('time')).toHaveText(updateDates.zh.slice(0, 9));
    await expect(iclr.locator('summary')).toContainText('查看论文与概览');
    await expect(page.locator('#portal-news [data-paper-acceptance][open]')).toHaveCount(1);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(latestAcceptance.locator('[data-paper-acceptance]')).not.toHaveAttribute('open', '');
    await expect(currentAcceptance.locator('time')).toHaveText(updateDates.zh[0]);
    await expect(rows.locator('time[datetime="2026-08-01"]')).toHaveText(updateDates.zh[3]);
    await expect(currentPreview.locator('summary')).toContainText('查看论文与概览');
    await currentAcceptance.getByRole('button', { name: '下一篇论文', exact: true }).click();
    await expect(currentPreview.getByRole('link', { name: /^EviCon:/ })).toHaveAttribute('href', /\/wiki\/EviCon_zh\/$/);
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText('ARBITER');
    await currentAcceptance.getByRole('button', { name: '上一篇论文', exact: true }).click();
    await latestAcceptance.locator('summary').click();
    await expect(latestHighlight).toContainText('大语言模型可能');
    await iclr.locator('summary').click();
    await iclr.getByRole('button', { name: '下一篇论文', exact: true }).click();
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'DynFrs');
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText('惰性标记');
    await iclr.getByRole('button', { name: '上一篇论文', exact: true }).click();
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
    await expectNoPageOverflow(page);
    expect(errors).toEqual([]);
  });
}

for (const zh of [false, true]) {
  const slugs = zh ? ['Qiao_Xinbao_zh', 'Research_zh', 'Publications_zh', 'CV_zh'] : ['Xinbao_Qiao', 'Research', 'Publications', 'CV'];
  for (const width of [320, 390, 768, 1024, 1440]) {
    test(`Academic pages: ${zh ? 'zh' : 'en'} navigation, filters and CV anchors at ${width}px`, async ({ page }) => {
      const errors = captureErrors(page);
      const pending = new Set();
      page.on('request', request => pending.add(request));
      page.on('requestfinished', request => pending.delete(request));
      page.on('requestfailed', request => pending.delete(request));
      await page.setViewportSize({ width, height: 860 });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (const [index, slug] of slugs.entries()) {
        const path = basePath + '/wiki/' + slug + '/';
        await page.goto(path, { waitUntil: 'networkidle' });
        const links = page.locator('.wiki-section-links');
        await expect(links.locator('a[aria-current="page"]')).toHaveAttribute('href', path);
        expect(await links.locator('a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href'))))
          .toEqual(slugs.map(s => basePath + '/wiki/' + s + '/'));
        await expectNoPageOverflow(page);
        expect(await page.locator('.wiki-tabs-inner').evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1);
        if (index === 0) {
          await expect(page.locator('.wiki-title-sub')).toHaveCount(0);
          await page.evaluate(() => document.fonts.ready);
          const detached = await page.locator('.wiki-body > p a.wiki-link-page').evaluateAll(links => links.flatMap(link => {
            const next = link.nextSibling;
            if (next?.nodeType !== Node.TEXT_NODE || !/^[.,;:!?。，；：！？]/u.test(next.textContent)) return [];
            const mark = document.createRange();
            mark.setStart(next, 0);
            mark.setEnd(next, 1);
            const text = document.createRange();
            text.selectNodeContents(link);
            const last = Array.from(text.getClientRects()).filter(rect => rect.width > 0).at(-1);
            return last && mark.getBoundingClientRect().top >= last.bottom - 2 ? [link.textContent] : [];
          }));
          expect(detached).toEqual([]);
          const facts = page.locator('.wiki-article-facts');
          await expect(facts).toHaveJSProperty('open', width > 1100);
          if (width <= 1100) {
            await expect(page.locator('.wiki-profile-portrait')).toBeVisible();
            await facts.locator('summary').click();
            await expect(facts.locator('img').first()).toBeVisible();
            await expectNoPageOverflow(page);
          }
          if (width <= 720) {
            await page.locator('.wiki-tabs-mobile-tools summary').click();
            await expect(page.locator('.wiki-tabs-tools-menu a')).toHaveCount(4);
            await page.locator('.wiki-tabs-tools-menu a').last().click({ trial: true });
          }
        } else if (index === 1) {
          const areas = page.locator('[data-guide-area]');
          await expect(areas).toHaveCount(3);
          await expect(areas.locator('strong')).toHaveCount(3);
          expect(await areas.locator('img').evaluateAll(nodes => nodes.every(img => img.naturalWidth > 0))).toBeTruthy();
          const boxes = await areas.evaluateAll(items => items.map(item => item.getBoundingClientRect().toJSON()));
          expect(Math.abs(boxes[1].top - boxes[0].top)).toBeLessThan(2);
          expect(boxes[1].left).toBeGreaterThanOrEqual(boxes[0].right);
          const titles = await areas.locator('strong').evaluateAll(nodes => nodes.map(e => e.getBoundingClientRect().top));
          expect(Math.abs(titles[1] - titles[0])).toBeLessThan(2);
          await expect(page.locator('[data-topic]')).toHaveCount(3);
        } else if (index === 2) {
          const papers = page.locator('.wiki-body tbody tr');
          const filters = page.locator('.publication-years');
          const venues = await papers.locator('td:nth-child(2) a').allTextContents();
          const years = venues.map(v => v.match(/\d{4}/)[0]);
          expect(years.length).toBeGreaterThan(0);
          for (const year of new Set(years)) {
            const option = filters.getByRole('button', { name: year });
            await option.click();
            await expect(option).toHaveAttribute('aria-pressed', 'true');
            await expect(papers).toHaveCount(years.filter(y => y === year).length);
            expect((await papers.locator('td:nth-child(2) a').allTextContents()).every(v => v.includes(year))).toBeTruthy();
          }
          await filters.getByRole('button').first().click();
          await expect(papers).toHaveCount(venues.length);
          await expectResourceAlignment(papers.locator('a.publication-resource-link'));
          expect(await papers.locator('[data-resources]').evaluateAll(fields => fields.every(field => {
            const links = [...field.querySelectorAll('a')];
            return links.every(link => Math.abs(link.offsetTop - links[0].offsetTop) <= 1);
          }))).toBeTruthy();
          // Returning to all years can bring new links into view. Let Next.js
          // finish those prefetches before navigating to the CV.
          let quietSince = Date.now();
          await expect.poll(() => {
            if (pending.size) quietSince = Date.now();
            return Date.now() - quietSince;
          }, { intervals: [100, 150, 250] }).toBeGreaterThanOrEqual(500);
          if (width <= 720) {
            expect(await papers.first().evaluate(row => row.cells[1].getBoundingClientRect().top < row.cells[0].getBoundingClientRect().top)).toBeTruthy();
            expect(await papers.locator('.publication-resource-link').evaluateAll(links => links.every(el => el.offsetHeight >= 44))).toBeTruthy();
          }
          await expectNoPageOverflow(page);
        } else {
          const cv = page.locator('[data-cv-document]');
          await expect(cv.locator('a[download]')).toHaveAttribute('href', /\.pdf$/);
          const anchors = cv.locator('a[href^="#cv-"]');
          expect(await anchors.count()).toBeGreaterThan(4);
          expect(await anchors.evaluateAll(nodes => nodes.every(a => document.getElementById(a.hash.slice(1))))).toBeTruthy();
          await cv.locator('a[href="#cv-experience"]').click();
          await expect(page).toHaveURL(/#cv-experience$/);
          await cv.locator('a[href^="#cv-paper-"]').first().click();
          await expect(cv.locator('[data-cv-paper]:target')).toBeInViewport();
        }
      }
      expect(errors).toEqual([]);
    });
  }
}

for (const slug of ['CV', 'CV_zh']) {
  for (const width of [1440, 320]) {
    test(`${slug}: PDF-aligned document, resource icons and section order at ${width}px`, async ({ page }) => {
      const errors = captureErrors(page);
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(`/wiki/${slug}/`, { waitUntil: 'networkidle' });
      const cv = page.locator('[data-cv-document]');
      await expect(cv).toHaveCount(1);
      await expect(cv.locator('[data-cv-paper]')).toHaveCount(8);
      await expectResourceAlignment(cv.locator('[data-cv-paper] a.publication-resource-link'));
      const [name, download] = await Promise.all([cv.locator('h2').boundingBox(), cv.locator('a[download]').boundingBox()]);
      expect(Math.abs(name.y + name.height / 2 - download.y - download.height / 2)).toBeLessThan(1);
      for (let index = 2; index < 7; index++) {
        const row = cv.locator('[data-cv-paper]').nth(index);
        await expect(row.locator('a.publication-resource-link svg')).toHaveCount(3);
        const icons = await row.locator('a.publication-resource-link svg').evaluateAll(elements => elements.map(element => element.dataset.linkIcon));
        expect(icons).toEqual(['openreview', 'arxiv', index === 4 ? 'publisher' : 'code']);
      }
      const manuscript = cv.locator('[data-cv-paper="8"]');
      await expect(manuscript).toContainText('DeCenter: Decentralized Learning as Optimal Transport for Barycentric Multi-Prototype Classification');
      await expect(manuscript).toContainText(slug === 'CV_zh' ? '仅与邻居通信' : 'communicate only with neighbors');
      await expect(manuscript).toContainText(slug === 'CV_zh' ? '在审。' : 'Under review.');
      await expect(manuscript.locator('a.publication-resource-link')).toHaveCount(0);
      for (const [number, id] of [[1, 'F6JfzMBdJT'], [2, 'hPMK4TNqK6']]) {
        const row = cv.locator('[data-cv-paper="' + number + '"]');
        await expect(row).toContainText('ICLR 2027');
        const resources = row.locator('a.publication-resource-link');
        await expect(resources).toHaveCount(number === 1 ? 2 : 1);
        await expect(resources.first()).toHaveAttribute('href', 'https://openreview.net/forum?id=' + id);
        if (number === 1) await expect(resources.nth(1)).toHaveAttribute('href', 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter');
      }
      const expectedName = slug === 'CV_zh' ? '乔鑫宝' : 'Xinbao Qiao';
      await expect(cv.locator('h2')).toContainText(expectedName);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '教育经历' : 'Education' })).toHaveCount(1);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '研究经历' : 'Experience' })).toHaveCount(1);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '精选论文' : 'Selected Publications' })).toHaveCount(1);
      if (slug === 'CV_zh') {
        await expect(cv.locator('[data-cv-paper="7"]')).toContainText('沈卓洋');
        await expect(cv.locator('[data-cv-paper="7"]')).not.toContainText('Zhuoyang Shen');
      } else {
        await expect(cv).toContainText('NUSRI CQ');
        await expect(cv).toContainText('Research Areas');
      }
      await expectNoPageOverflow(page);
      if (width === 1440 && slug === 'CV_zh') {
        await cv.locator('[data-cv-paper="1"]').scrollIntoViewIfNeeded();
        await captureScreenshot(cv.locator('[data-cv-paper="1"]'), 'cv-zh-publication-links.png');
      }
      expect(errors).toEqual([]);
    });
  }
}

test('Updates archive retains the older bilingual events and all seven first-page previews', async ({ page }) => {
  const errors = captureErrors(page);
  await page.goto('/updates/', { waitUntil: 'networkidle' });
  await expect(page.locator('#updates-en time')).toHaveText(updateDates.en);
  await expect(page.locator('#updates-zh time')).toHaveText(updateDates.zh);
  await expect(page.locator('time[datetime="2026-12-17"]')).toHaveCount(2);
  await expect(page.locator('time[datetime="2026-08-01"]')).toHaveCount(2);
  await expect(page.locator('time[datetime="2022-09"]')).toHaveCount(2);
  await expect(page.locator('time[datetime="2022-07"]')).toHaveCount(2);
  await expect(page.locator('[data-paper-acceptance]')).toHaveCount(10);
  for (const language of ['en', 'zh']) {
    if (language === 'zh') await page.locator('#updates-en a[href="#updates-zh"]').click();
    const edition = page.locator('#updates-' + language);
    await expect(edition).toBeVisible();
    await expect(page.locator('article h1:visible')).toHaveCount(1);
    await expect(page.locator('.wiki-search input')).toHaveAttribute('placeholder', language === 'zh' ? '搜索词条' : 'Search the wiki');
    await expect(edition.locator('[data-paper-acceptance] img')).toHaveCount(2);
    for (const disclosure of await edition.locator('[data-paper-acceptance]').all()) {
      if (await disclosure.getAttribute('open') === null) await disclosure.locator('summary').click();
    }
    await expect(edition.locator('[data-paper-acceptance] img')).toHaveCount(7);
    await expectNoPageOverflow(page);
  }
  await expect(page.locator('[data-paper-acceptance] img')).toHaveCount(14);
  expect(errors).toEqual([]);
});


for (const width of [320, 390, 768, 1440]) {
  test('Research guide at ' + width + 'px keeps the scenario and links in both languages', async ({ page }) => {
    const errors = captureErrors(page);
    await page.setViewportSize({ width, height: 844 });
    await page.goto(basePath + '/wiki/Research_zh/', { waitUntil: 'networkidle' });
    const guide = page.locator('[data-research-guide]');
    const steps = guide.locator('#guide-steps');
    const initial = await steps.locator('img').first().getAttribute('src');
    const options = guide.locator('[data-topic]');
    for (const suffix of ['_zh', '']) {
      await expect(options).toHaveCount(3);
      expect(await options.evaluateAll(buttons => buttons.every(button => {
        const label = button.querySelector('span').getBoundingClientRect();
        const box = button.getBoundingClientRect();
        return label.left - box.left >= 10 && Math.abs((box.top + box.bottom - label.top - label.bottom) / 2) < 2;
      }))).toBeTruthy();
      const scenarios = guide.locator('[data-comparison] button');
      if (suffix) await scenarios.last().click();
      await expect(scenarios.last()).toHaveAttribute('aria-pressed', 'true');
      await expect(steps.locator('img').first()).toHaveAttribute('src', initial);
      const papers = new Set();
      const scopes = new Set();
      const topics = new Set();
      for (const area of await guide.locator('[data-guide-area]').all()) {
        await area.click();
        await expect(area).toHaveAttribute('aria-pressed', 'true');
        scopes.add(await guide.locator('#guide-area > div').first().innerText());
        await expect(page.getByText(/When local evidence is incomplete|当本地经验不足时/)).toHaveCount(0);
        for (const option of await options.all()) {
          await option.click();
          await expect(option).toHaveAttribute('aria-pressed', 'true');
          const key = await option.getAttribute('data-topic');
          topics.add(key);
          const link = guide.locator('#guide-reading a').first();
          await expect(link).toHaveAttribute('href', basePath + '/wiki/' + key + suffix + '/');
          await expect(steps.locator('img')).toHaveCount(['LLM_Reliability', 'Fairness_and_Robustness'].includes(key) ? 2 : 3);
          await expect(steps.locator('svg')).toHaveCount(['LLM_Reliability', 'Fairness_and_Robustness'].includes(key) ? 0 : 2);
          for (const detail of await guide.locator('details').all()) {
            await detail.locator('summary').click();
            const paper = detail.locator('a');
            await expect(paper).toBeVisible();
            const href = await paper.getAttribute('href');
            expect(href.endsWith('_zh/')).toBe(Boolean(suffix));
            papers.add(href);
            await expectNoPageOverflow(page);
          }
        }
      }
      expect(scopes.size).toBe(3);
      expect(topics.size).toBe(8);
      expect(papers.size).toBe(7);
      if (suffix) {
        await guide.locator('[data-guide-area="AI_and_Networks"]').click();
        await scenarios.last().click();
        const toggle = page.locator('a.lang-toggle:visible').first();
        await expect(toggle).toHaveAttribute('href', basePath + '/wiki/Research/?guide=Collaborative_Evaluation.alternate');
        await toggle.click();
        await expect(page).toHaveURL(/Research\/\?guide=Collaborative_Evaluation.alternate$/);
      }
    }
    expect(errors).toEqual([]);
  });
}
