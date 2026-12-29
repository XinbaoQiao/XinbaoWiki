import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

function synopsis(slug) {
  const source = fs.readFileSync(path.join('wiki', slug + '.md'), 'utf8');
  const text = matter(source).data.paper_highlight.tldr;
  expect(text).toBeTruthy();
  return text;
}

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
// Native lazy images inside closed details have no load to decode. Exercise
// the actual reader path and check every image, including those below the fold.
async function checkSubareaArtwork(images) {
  await expect(images).toHaveCount(8);
  for (const image of await images.all()) {
    await expect(image).toBeVisible();
    if (!await image.evaluate(img => img.complete && img.naturalWidth > 0)) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate(img => img.complete && img.naturalWidth > 0)).toBe(true);
    }
    await image.evaluate(img => img.decode());
  }
}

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

test.describe('Research with scripting disabled', () => {
  test.use({ javaScriptEnabled: false });
  test('one ordered list keeps area links and native controls', async ({ page }) => {
    await page.goto(basePath + '/wiki/Research/');
    const areas = page.locator('ol[data-research-guide] > li');
    await expect(areas).toHaveCount(3);
    await expect(areas.locator('h3 a:visible')).toHaveCount(3);
    await areas.first().locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(areas.first().locator('[data-subarea]:visible')).toHaveCount(2);
    await expect(areas.first().locator('#networks-for-ai a').first()).toHaveAttribute('href', basePath + '/wiki/Distributed_Learning/');
  });
});

test.describe('Research guide touch navigation', () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  test('Research subarea links reveal their parent, even across a language change', async ({ page }) => {
    const guide = page.locator('ol[data-research-guide]');
    await page.goto(basePath + '/wiki/Research/#data-use', { waitUntil: 'networkidle' });
    await expect(guide.locator('#data-use')).toBeInViewport();
    await expect(guide.locator('details[open]')).toHaveCount(1);
    const next = page.locator('a.lang-toggle:visible').first();
    await expect(next).toHaveAttribute('href', basePath + '/wiki/Research_zh/#data-use');
    await next.tap();
    await expect(guide.locator('#data-use h4')).toHaveText('数据使用');
    await expect(guide.locator('#data-use')).toBeInViewport();
    await expect(guide.locator('[data-subarea]:visible')).toHaveCount(3);
    await guide.locator('details[open] summary').tap();
    await expect(guide.locator('[data-subarea]:visible')).toHaveCount(0);
    await expect(page).toHaveURL(basePath + '/wiki/Research_zh/');
    await expectNoPageOverflow(page);
  });

  test('Research areas list only their primary projects before publications', async ({ page }) => {
    for (const suffix of ['', '_zh']) {
      const wiki = key => basePath + '/wiki/' + key + suffix + '/';
      const guide = matter(fs.readFileSync('wiki/Research' + suffix + '.md', 'utf8')).data.research_guide;
      const projects = matter(fs.readFileSync('wiki/Projects' + suffix + '.md', 'utf8')).data.research_projects;
      for (const area of guide.areas) {
        await page.goto(wiki(area.slug));
        const body = page.locator('article .wiki-body');
        const expected = projects.filter(project => area.subareas.some(row => row.problems.includes(project.problem)));
        const section = body.locator('h2').filter({ hasText: suffix ? '研究项目' : 'Research projects' });
        await expect(section).toHaveCount(expected.length ? 1 : 0);
        if (!expected.length) continue;
        const projectsList = section.locator('xpath=following-sibling::*[1][self::ul]');
        const links = projectsList.locator('a');
        await expect(links).toHaveText(expected.map(project => project.heading));
        for (const [index, project] of expected.entries()) {
          await expect(links.nth(index)).toHaveAttribute('href', wiki('Projects') + '#project-' + project.id);
        }
        await expect(projectsList.locator('xpath=following-sibling::*[1][self::h2]')).toHaveText(suffix ? '论文' : 'Publications');
        await expectNoPageOverflow(page);
      }
    }
  });

  for (const suffix of ['', '_zh']) {
    test(`area to paper and back to its project in ${suffix ? 'Chinese' : 'English'}`, async ({ page }) => {
      const wiki = slug => basePath + '/wiki/' + slug + suffix + '/';
      const project = wiki('Projects') + '#project-training-records';
      const tap = async (container, href) => {
        await page.locator(container + ' a[href="' + href + '"]').first().tap({ timeout: 9000 });
        const destination = new URL(href, page.url());
        await expect(page).toHaveURL(destination.href);
        await expect(page.locator('article.wiki-page')).toHaveAttribute('data-page-slug', destination.pathname.split('/').at(-2));
        await expectNoPageOverflow(page);
      };
      await page.goto(wiki('Research'));
      await tap('[data-guide-area] h3', wiki('Data_Centric_Machine_Learning'));
      await tap('.wiki-body', wiki('Data_Selection'));
      await tap('.topic-path', project);
      await expect(page.locator('#project-training-records')).toBeInViewport();
      await tap('.wiki-body', wiki('DynFrs'));
      await tap('.entry-trail', project);
      const record = page.locator('#project-training-records');
      await expect(record).toBeInViewport();
      const path = record.locator('.project-path');
      await expect(path.locator('a')).toHaveCount(3);
      await expect(path.locator('a').first()).toHaveAttribute('href', wiki('Data_Centric_Machine_Learning'));
      expect((await path.boundingBox()).y).toBeLessThan((await record.locator('img').boundingBox()).y);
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

async function expectCompactAlignment(figure) {
  await figure.locator('img').evaluate(image => image.decode());
  const layout = await figure.evaluate(el => {
    const img = el.querySelector('img');
    const rect = node => node?.getBoundingClientRect().toJSON();
    const cover = rect(img.parentElement);
    const image = rect(img);
    const title = rect(el.querySelector('figcaption > a'));
    const summary = rect(el.querySelector('[data-paper-summary]'));
    const resource = rect(el.querySelector('figcaption .publication-resource-link'));
    return {
      slug: el.dataset.paperSlug, row: rect(el), cover, image, title, summary, resource,
      natural: img.naturalWidth / img.naturalHeight
    };
  });
  const { slug, row, cover, image, title, summary, resource } = layout;
  // At intermediate widths the title spans the row above the two columns.
  // At the narrowest width the summary can instead span the row below them.
  const adjacent = [title, summary].find(box => box && box.left > cover.right);
  expect(adjacent, slug + ' text beside the cover').toBeTruthy();
  expect(Math.abs(cover.top - adjacent.top), slug + ' first row alignment').toBeLessThanOrEqual(1);
  expect(Math.abs(image.top - adjacent.top), slug + ' visible page edge').toBeLessThanOrEqual(2);
  expect(Math.abs(image.width / image.height - layout.natural), slug + ' intact first page').toBeLessThan(0.02);
  expect(Math.abs(cover.left - row.left)).toBeLessThanOrEqual(1);
  if (title && summary) {
    expect(summary.top).toBeGreaterThanOrEqual(title.bottom - 1);
    if (title.left <= cover.right) expect(title.bottom).toBeLessThanOrEqual(cover.top);
    if (summary.left <= cover.right) {
      expect(summary.top).toBeGreaterThanOrEqual(cover.bottom);
      expect(Math.abs(summary.left - row.left)).toBeLessThanOrEqual(1);
    }
  }
  if (resource) {
    const text = summary ?? title;
    expect(resource.top).toBeGreaterThanOrEqual(text.bottom - 1);
    expect(Math.abs(resource.left - text.left)).toBeLessThanOrEqual(1);
    expect(resource.right).toBeLessThanOrEqual(row.right + 1);
    if (summary && summary.left > cover.right) {
      // Short captions keep the PDF at the foot of the page. Longer text
      // may need more height, but it must never push the cover down.
      expect(Math.abs(resource.bottom - row.bottom), slug + ' PDF alignment').toBeLessThanOrEqual(1);
    }
    const link = figure.locator('figcaption .publication-resource-link');
    await expect(link).toHaveCSS('display', 'inline-flex');
    await expectResourceAlignment(link);
  }
  return { column: adjacent.left - row.left, summaryBeside: summary && summary.left > cover.right };
}

async function expectDatedHeadlines(container, width) {
  const rows = await container.locator('li:has(> time)').evaluateAll(items => items.map(li => {
    function firstLine(el) {
      const range = document.createRange();
      range.selectNodeContents(document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode());
      return range.getClientRects()[0];
    }
    const date = firstLine(li.querySelector('time'));
    const link = li.querySelector('a');
    const title = firstLine(link);
    const intro = li.querySelector(':scope > div > p');
    const size = el => parseFloat(getComputedStyle(el).fontSize);
    return { dy: (date.top + date.bottom - title.top - title.bottom) / 2,
      distinct: !intro || size(link) > size(intro),
      stacked: date.bottom <= title.top && Math.abs(date.left - title.left) <= 1 };
  }));
  expect(rows.length).toBeGreaterThan(0);
  for (const row of rows) {
    expect(row.distinct, 'Update title is larger than its introduction').toBe(true);
    if (width <= 760) expect(row.stacked).toBe(true);
    else expect(Math.abs(row.dy)).toBeLessThanOrEqual(1.5);
  }
}

test('Page titles stay above chapter headings on both sides of the responsive breakpoints', async ({ page }) => {
  for (const slug of ['EviCon', 'EviCon_zh', 'AI_and_Networks', 'AI_and_Networks_zh']) {
    await page.goto(basePath + '/wiki/' + slug + '/', { waitUntil: 'networkidle' });
    for (const width of [320, 372, 390, 720, 721, 761, 965, 1024, 1440]) {
      await page.setViewportSize({ width, height: 950 });
      const levels = await page.locator('article.wiki-page').evaluate(article => {
        const size = sel => parseFloat(getComputedStyle(article.querySelector(sel)).fontSize);
        return [size('h1'), size('.wiki-body > h2'),
          article.querySelector('.wiki-body > h3') ? size('.wiki-body > h3') : size('.wiki-body')];
      });
      expect(levels[0] - levels[1], slug + ' at ' + width).toBeGreaterThanOrEqual(3);
      expect(levels[1] - levels[2], slug + ' at ' + width).toBeGreaterThanOrEqual(2);
      await expectNoPageOverflow(page);
    }
  }
});

test('The first update retains its text columns and heading order when opened', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const news = page.locator('#portal-news');
  const toggle = news.locator('> summary');
  const preview = news.locator('.wiki-portal-news-preview');
  const first = news.locator('.wiki-portal-news-list > li').first();
  const left = async el => (await el.boundingBox()).x;
  const font = el => el.evaluate(node => parseFloat(getComputedStyle(node).fontSize));
  for (const width of [320, 481, 540, 760, 761, 1440]) {
    await page.setViewportSize({ width, height: 950 });
    await expect(preview).toBeVisible();
    // Let the closed panel finish its width transition after a viewport change.
    await news.evaluate(panel => Promise.all(panel.getAnimations().map(animation => animation.finished)));
    const dateX = await left(preview.locator('time'));
    const titleX = await left(preview.locator('b'));
    await toggle.click();
    const title = first.locator('[data-paper-announcement] a');
    await expect(title).toBeVisible();
    expect(Math.abs(await left(first.locator('time')) - dateX)).toBeLessThanOrEqual(1);
    expect(Math.abs(await left(title) - titleX)).toBeLessThanOrEqual(1);
    const paperSize = await font(first.locator('figcaption > a:visible'));
    expect(await font(title)).toBeGreaterThan(paperSize);
    expect(paperSize).toBeGreaterThan(await font(first.locator('[data-paper-summary]')));
    await expectDatedHeadlines(news, width);
    await toggle.click();
  }
});

for (const width of [320, 390, 768, 1440]) {
  test('Archive date and paper navigation alignment at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 950 });
    await page.goto('/updates/', { waitUntil: 'networkidle' });
    for (const language of ['en', 'zh']) {
      if (language === 'zh') await page.locator('#updates-en a[href="#updates-zh"]').click();
      const edition = page.locator('#updates-' + language);
      await expect(edition).toBeVisible();
      await expectDatedHeadlines(edition, width);
      const preview = edition.locator('[data-paper-acceptance][open]').first();
      const summary = await preview.locator('summary').boundingBox();
      const controls = await preview.locator('[data-paper-navigation]').boundingBox();
      expect(summary.x + summary.width).toBeLessThanOrEqual(controls.x);
      expect(Math.abs(summary.y + summary.height / 2 - controls.y - controls.height / 2)).toBeLessThanOrEqual(1);
      await expectCompactAlignment(preview.locator('figure:visible'));
      await preview.locator('[data-paper-navigation] button').last().click();
      await expect(preview.locator('output')).toHaveText('2 / 2');
      await expect(preview.locator('figure:visible')).toHaveCount(1);
      await expectCompactAlignment(preview.locator('figure:visible'));
      await expectNoPageOverflow(page);
    }
  });
}

async function expectCvPublicationAlignment(cv, width) {
  const rows = await cv.locator('[data-cv-paper]').evaluateAll(items => items.map(item => {
    // Measure actual text on the first line, even if a link wraps onto several lines.
    const center = rect => (rect.top + rect.bottom) / 2;
    const textRect = element => {
      const range = document.createRange();
      range.selectNodeContents(document.createTreeWalker(element, NodeFilter.SHOW_TEXT).nextNode());
      return range.getClientRects()[0];
    };
    const title = item.querySelector('[data-cv-title]');
    const first = textRect(title);
    const venue = textRect(item.querySelector('[data-cv-venue]'));
    const icons = [...item.querySelectorAll('a.publication-resource-link')].map(link => {
      const icon = link.querySelector('svg').getBoundingClientRect();
      const target = link.getBoundingClientRect();
      return { y: center(icon), x: icon.left, size: Math.min(target.width, target.height),
        top: target.top, bottom: target.bottom };
    });
    return {
      first: center(first), number: center(textRect(item.querySelector('[data-cv-number]'))),
      titleBottom: title.getBoundingClientRect().bottom, titleLeft: first.left,
      locationTop: item.querySelector('[data-cv-location]')?.getBoundingClientRect().top,
      venue: center(venue), venueLeft: venue.left, venueRight: venue.right, icons
    };
  }));
  const desktop = width > 720;
  for (const row of rows) {
    expect(Math.abs(row.number - row.first)).toBeLessThanOrEqual(1.5);
    if (desktop) {
      expect(Math.abs(row.venue - row.first)).toBeLessThanOrEqual(1.5);
      expect(Math.abs(row.venueRight - rows[0].venueRight)).toBeLessThanOrEqual(1);
      if (row.icons.length) expect(Math.abs(row.icons[0].x - rows[0].icons[0].x)).toBeLessThanOrEqual(1);
    } else {
      expect(row.venue).toBeGreaterThan(row.titleBottom);
      expect(Math.abs(row.venueLeft - row.titleLeft)).toBeLessThanOrEqual(1);
    }
    for (const icon of row.icons) {
      expect(Math.abs(icon.y - (desktop ? row.first : row.venue))).toBeLessThanOrEqual(1.5);
      if (width <= 960) expect(icon.size).toBeGreaterThanOrEqual(44);
      if (!desktop) {
        expect(icon.top).toBeGreaterThanOrEqual(row.titleBottom - 1);
        if (row.locationTop != null) expect(icon.bottom).toBeLessThanOrEqual(row.locationTop + 1);
      }
    }
  }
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
  page.on('requestfailed', request => {
    const failure = request.failure()?.errorText;
    // Rapid back navigation can cancel the mocked visit while leaving a page.
    if (request.method() === 'POST' && failure === 'net::ERR_ABORTED' &&
        request.url() === new URL(activityPath, page.url()).href) return;
    errors.push(`${request.method()} ${request.url()}: ${failure}`);
  });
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
    await expect(newsSummary.locator('em')).toHaveText('9 updates');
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
    await expectDatedHeadlines(news, width);
    await expect(page.locator('#portal-news time[datetime^="2022-"]')).toHaveCount(0);
    const disclosures = page.locator('#portal-news [data-paper-acceptance]');
    await expect(disclosures).toHaveCount(5);
    const currentAcceptance = rows.filter({ has: page.locator('time[datetime="2026-12-17"]') });
    const currentPreview = currentAcceptance.locator('[data-paper-acceptance]');
    await expect(currentAcceptance.locator('time')).toHaveText(updateDates.en[0]);
    await expect(rows.locator('time[datetime="2026-08-01"]')).toHaveText(updateDates.en[3]);
    await expect(currentPreview).toHaveAttribute('open', '');
    await expect(currentPreview.locator('summary')).toContainText('Paper summary (2)');
    await expect(currentPreview.locator('summary')).not.toContainText('Camera-Ready');
    await expect(currentPreview.locator('img')).toHaveCount(1);
    await expect(currentPreview.locator('img').first()).toHaveAttribute('src', /\/papers\/dwb-iclr-2027\/camera-ready-first-page\.webp$/);
    const compactPager = currentAcceptance.locator('[data-paper-navigation]');
    await expect(compactPager.locator('output')).toHaveText('1 / 2');
    await compactPager.getByRole('button', { name: 'Next paper' }).click();
    await expect(currentPreview.locator('img')).toHaveCount(1);
    await expect(currentPreview.locator('img')).toHaveAttribute('src', /\/papers\/evicon-iclr-2027\/first-page\.webp$/);
    await expect(currentPreview.getByRole('link', { name: /^EviCon:/ })).toHaveAttribute('href', /\/wiki\/EviCon\/$/);
    await expect(currentPreview.locator('[data-paper-slug="EviCon"] figcaption')).not.toContainText('Camera-Ready');
    await expect(compactPager.locator('output')).toHaveText('2 / 2');
    await compactPager.getByRole('button', { name: 'Previous paper' }).click();
    await expect(currentPreview.locator('a[href="https://arxiv.org/pdf/2612.35021"]')).toHaveText('arXiv PDF');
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
    const active = iclr.locator('figure:visible');
    await expect(active).toHaveCount(1);
    await expect(active).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
    const reader = iclr.getByRole('region');
    await reader.focus();
    await reader.press('ArrowRight');
    await expect(active).toHaveAttribute('data-paper-slug', 'DynFrs');
    await expect(iclr.locator('img')).toHaveCount(1);
    await reader.press('ArrowLeft');
    await expect(active).toHaveAttribute('data-paper-slug', 'Hessian_Free_Online_Certified_Unlearning');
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
    // Measure the row in one animation frame. The entire announcement can
    // move while the expanded gallery changes the height of the page.
    const [titleRect, firstControl, carouselRect, overview] = await currentAcceptance.evaluate(row => {
      const box = selector => row.querySelector(selector).getBoundingClientRect().toJSON();
      return [box('[data-paper-announcement] a'), box('[data-paper-navigation] button'),
        box('[data-paper-navigation]'), box('[data-paper-acceptance] summary')];
    });
    if (width === 1440) {
      expect(carouselRect.x).toBeGreaterThan(titleRect.x + titleRect.width);
      expect(Math.abs(titleRect.y + titleRect.height / 2 - carouselRect.y - carouselRect.height / 2)).toBeLessThan(1);
    } else {
      expect(firstControl.height).toBeGreaterThanOrEqual(43.9);
      expect(overview.x + overview.width).toBeLessThanOrEqual(carouselRect.x);
      expect(Math.abs(overview.y - carouselRect.y)).toBeLessThan(1);
      expect(carouselRect.x + carouselRect.width).toBeLessThanOrEqual(width + 1);
      expect(titleRect.y + titleRect.height <= carouselRect.y + 1 || titleRect.x + titleRect.width <= carouselRect.x).toBe(true);
    }
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCSS('object-fit', 'contain');
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'Decentralized_Free_Support_Wasserstein_Barycenter');
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText(synopsis('Decentralized_Free_Support_Wasserstein_Barycenter'));
    await expect(currentActive.locator('a[href="https://arxiv.org/abs/2612.35021"]')).toHaveText('arXiv');
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCount(1);
    await expect(currentActive.locator('[data-paper-supporting-images] img')).toHaveCount(3);
    await currentAcceptance.getByRole('button', { name: 'Next paper', exact: true }).click();
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'EviCon');
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText(synopsis('EviCon'));
    await expect(currentActive.locator('[data-paper-image="framework"] img')).toHaveCount(1);
    await expect(currentActive.locator('[data-paper-supporting-images] img')).toHaveCount(3);
    await expect(currentActive.locator('[data-paper-image="first-page"] img')).not.toHaveAttribute('alt', /Camera-Ready/i);
    await currentAcceptance.getByRole('button', { name: 'Previous paper', exact: true }).click();
    await expect(currentActive).toHaveAttribute('data-paper-slug', 'Decentralized_Free_Support_Wasserstein_Barycenter');
    const latestFirstPage = latestAcceptance.locator('[data-paper-image="first-page"] img');
    const detailedImageWidth = (await latestFirstPage.boundingBox()).width;
    if (width === 1440) {
      const track = (await page.locator('.wiki-portal-search').boundingBox()).width;
      expect(compactWidth).toBeCloseTo(track, 0);
      const availableWidth = (await page.locator('.wiki-main').boundingBox()).width;
      expect(detailedWidth).toBeCloseTo(Math.min(1084, availableWidth), 0);
      expect(detailedWidth).toBeGreaterThan(compactWidth);
    }
    expect(detailedImageWidth).toBeGreaterThan(compactImageWidth * (width >= 1024 ? 1 : 1.1));
    expect((await detailedButton.boundingBox()).height).toBeGreaterThanOrEqual((width <= 760 ? 44 : 30) - .1);
    const latestHighlight = latestAcceptance.locator('[data-paper-highlight]');
    await expect(latestHighlight).toContainText(synopsis('Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models'));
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
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText(synopsis('Hessian_Free_Online_Certified_Unlearning'));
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
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText(synopsis('DynFrs'));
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
    await expect(newsSummary.locator('em')).toHaveText('9 条动态');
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
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText(synopsis('Decentralized_Free_Support_Wasserstein_Barycenter_zh'));
    await expect(currentActive.locator('a[href="https://arxiv.org/abs/2612.35021"]')).toHaveText('arXiv');
    await currentAcceptance.getByRole('button', { name: '下一篇论文', exact: true }).click();
    await expect(currentPreview.getByRole('link', { name: /^EviCon:/ })).toHaveAttribute('href', /\/wiki\/EviCon_zh\/$/);
    await expect(currentActive.locator('[data-paper-highlight]')).toContainText(synopsis('EviCon_zh'));
    await currentAcceptance.getByRole('button', { name: '上一篇论文', exact: true }).click();
    await latestAcceptance.locator('summary').click();
    await expect(latestHighlight).toContainText(synopsis('Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh'));
    await iclr.locator('summary').click();
    await iclr.getByRole('button', { name: '下一篇论文', exact: true }).click();
    await expect(activeFigure).toHaveAttribute('data-paper-slug', 'DynFrs');
    await expect(activeFigure.locator('[data-paper-highlight]')).toContainText(synopsis('DynFrs_zh'));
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
        const links = page.locator('.wiki-sidebar-desktop [data-sidebar-section="navigation"]');
        if (index === 0) {
          await page.goto(path, { waitUntil: 'networkidle' });
        } else {
          // Navigate as a reader would, without cancelling in-flight route prefetches.
          await links.locator('a[href="' + path + '"]').click();
          await expect(page).toHaveURL(url => url.pathname === path);
          await expect(page.locator('article.wiki-page')).toHaveAttribute('data-page-slug', slug);
          await page.evaluate(() => document.fonts.ready);
        }
        await expect(links.locator('a[aria-current="page"]')).toHaveAttribute('href', path);
        expect(await links.locator('a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href'))))
          .toEqual(slugs.map(s => basePath + '/wiki/' + s + '/'));
        await expectNoPageOverflow(page);
        await expect(page.locator('.wiki-tabs, .wiki-page .edit-link')).toHaveCount(0);
        const tools = page.locator('.wiki-page-tools');
        await expect(tools).toHaveCount(1);
        await expect(tools.locator('a:visible')).toHaveCount(4);
        const actions = await tools.locator('a').evaluateAll(links => links.map(link => {
          const box = link.getBoundingClientRect();
          return { y: box.y + box.height / 2, x: box.x, end: box.right, height: box.height };
        }));
        expect(actions.every((item, i) => item.height >= 44 && Math.abs(item.y - actions[0].y) < 1 &&
          (!i || item.x - actions[i-1].end <= 20))).toBe(true);
        await expect(tools.locator('a').first()).toBeInViewport();
        if (index === 0) {
          await expect(page.locator('.wiki-title-sub')).toHaveCount(0);
          await page.evaluate(() => document.fonts.ready);
          const rail = page.locator('.wiki-sidebar-desktop');
          const groups = ['researchAreas', 'education', 'experience'];
          const names = zh
            ? [['AI 与网络', '以数据为中心的机器学习', '可信 AI'], ['香港中文大学', '浙江大学', '山东大学'], ['NUSRI-CQ']]
            : [['AI and Networks', 'Data-Centric ML', 'Trustworthy AI'], ['CUHK', 'ZJU', 'SDU'], ['NUSRI-CQ']];
          for (const [i, group] of groups.entries()) {
            const part = rail.locator('[data-sidebar-section="' + group + '"]');
            await expect(part.locator('a')).toHaveText(names[i]);
            if (width > 960) await expect(part).toBeInViewport({ ratio: 1 });
            else await expect(part).toBeHidden();
          }
          await expect(rail.locator('a:visible')).toHaveCount(width > 960 ? 12 : 5);
          const areaLinks = page.locator('.wiki-body > p:has(~ .wiki-article-contents) > a:first-child');
          await expect(areaLinks).toHaveText(zh ? names[0] : ['AI and Networks', 'Data-Centric Machine Learning', 'Trustworthy AI']);
          if (!zh && width > 960) {
            const research = rail.locator('[data-sidebar-section="researchAreas"] a');
            const heights = await research.evaluateAll(links => links.map(a => a.offsetHeight));
            expect(new Set(heights).size).toBe(1);
          }
          const formats = await areaLinks.evaluateAll(links => links.map(link => {
            const style = getComputedStyle(link);
            const block = link.parentElement;
            const firstLabel = block.querySelector('strong');
            return [block.firstChild === link, Math.round(link.getBoundingClientRect().x),
              style.color, style.fontFamily, style.fontSize, style.fontWeight, getComputedStyle(block).paddingTop,
              style.display === 'block' && parseFloat(style.fontSize) > parseFloat(getComputedStyle(block).fontSize)
                && link.getBoundingClientRect().bottom <= firstLabel.getBoundingClientRect().top];
          }));
          expect(formats[0][0]).toBe(true);
          expect(formats[0].at(-1)).toBe(true);
          for (const format of formats.slice(1)) expect(format).toEqual(formats[0]);
          const labels = page.locator('.wiki-body > p:has(~ .wiki-article-contents) > a:first-child ~ strong');
          await expect(labels).toHaveCount(8);
          const splitLabels = await labels.evaluateAll(items => items.filter(item => {
            const range = document.createRange();
            range.selectNodeContents(item);
            const lines = Array.from(range.getClientRects()).filter(rect => rect.width > 0);
            return new Set(lines.map(rect => Math.round(rect.top))).size > 1;
          }).map(item => item.textContent));
          expect(splitLabels).toEqual([]);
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
          if (width <= 1100) {
            await expect(page.locator('.profile-contact a[href^="mailto:"]')).toBeVisible();
            const links = page.locator('.profile-contact a');
            await expect(links).toHaveCount(3);
            expect(await links.evaluateAll(items => new Set(items.map(el => el.getBoundingClientRect().y)).size)).toBe(1);
          }
          await expect(tools.locator('a')).toHaveCount(4);
          await expect(tools.locator('a').nth(2)).toHaveAttribute('href', 'https://github.com/XinbaoQiao/XinbaoWiki/blob/main/wiki/' + slug + '.md');
          await tools.locator('a').last().click({ trial: true });
          await expectNoPageOverflow(page);
        } else if (index === 1) {
          const owner = page.locator('.wiki-body > p:first-child a').first();
          await expect(owner).toHaveText(zh ? '乔鑫宝' : 'Xinbao Qiao');
          await expect(owner).toHaveAttribute('href', basePath + (zh ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/'));
          const areas = page.locator('[data-guide-area]');
          await expect(areas).toHaveCount(3);
          await expect(areas.locator('h3 a')).toHaveCount(3);
          await expect(areas.locator('[data-subarea]')).toHaveCount(8);
          const illustrations = areas.locator('[data-subarea] img');
          await expect(illustrations).toHaveCount(8);
          await expect(areas.locator('details[open]')).toHaveCount(0);
          expect(await illustrations.evaluateAll(images => images.every(image => image.loading === 'lazy'))).toBe(true);
          for (const summary of await areas.locator('summary').all()) await summary.click();
          await checkSubareaArtwork(illustrations);
          expect(await illustrations.evaluateAll(images => images.every(image => image.naturalWidth > 0))).toBeTruthy();
        } else if (index === 2) {
          const papers = page.locator('.wiki-body tbody tr');
          const filters = page.locator('.publication-years');
          const venues = await papers.locator('td:nth-child(2) a').allTextContents();
          const years = venues.map(v => v.match(/\d{4}/)[0]);
          expect(years.length).toBeGreaterThan(0);
          const authors = papers.locator('.publication-author strong a');
          await expect(authors).toHaveCount(years.length);
          for (const author of await authors.all()) {
            await expect(author).toHaveText(zh ? '乔鑫宝' : 'Xinbao Qiao');
            await expect(author).toHaveAttribute('href', basePath + (zh ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/'));
          }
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
  for (const width of [1440, 768, 390, 320]) {
    test(`${slug}: CV document, publication alignment and section order at ${width}px`, async ({ page }) => {
      const errors = captureErrors(page);
      await page.setViewportSize({ width, height: 1100 });
      await page.goto(`/wiki/${slug}/`, { waitUntil: 'networkidle' });
      const cv = page.locator('[data-cv-document]');
      await expect(cv).toHaveCount(1);
      const areas = cv.locator('[data-cv-areas] dt a');
      const suffix = slug === 'CV_zh' ? '_zh' : '';
      expect(await areas.evaluateAll(links => links.map(a => a.pathname))).toEqual(
        ['AI_and_Networks', 'Data_Centric_Machine_Learning', 'Trustworthy_AI'].map(area => '/wiki/' + area + suffix + '/')
      );
      await expect(cv.locator('[data-cv-areas] dd')).toHaveCount(3);
      await page.evaluate(() => document.fonts.ready);
      const areaLayout = await cv.locator('[data-cv-areas] dt').evaluateAll(labels => labels.map(label => {
        const name = label.getBoundingClientRect();
        const focus = label.nextElementSibling.getBoundingClientRect();
        return { lines: Math.round(name.height / parseFloat(getComputedStyle(label).lineHeight)),
          aligned: name.right <= focus.left && Math.abs(name.top - focus.top) <= 1,
          stacked: name.bottom <= focus.top + 1 && Math.abs(name.left - focus.left) <= 1 };
      }));
      for (const row of areaLayout) {
        expect(row.lines).toBe(1);
        expect(width <= 720 ? row.stacked : row.aligned).toBe(true);
      }
      expect(await cv.locator('a[href^="#cv-paper-"]').evaluateAll(links => links.map(a => a.hash))).toEqual(
        [1, 8, 4, 3, 5, 6, 7].map(id => '#cv-paper-' + id)
      );
      await expect(cv.locator('[data-cv-paper]')).toHaveCount(8);
      await expectResourceAlignment(cv.locator('[data-cv-paper] a.publication-resource-link'));
      await expect(cv.locator('[data-cv-location]')).toHaveCount(7);
      await expect(cv.locator('[data-cv-paper="8"] [data-cv-location]')).toHaveCount(0);
      for (const location of await cv.locator('[data-cv-location]').all()) {
        await location.scrollIntoViewIfNeeded();
        const layout = await location.evaluate(el => {
          const venue = el.closest('[data-cv-paper]').querySelector('[data-cv-venue]');
          const line = venue.getBoundingClientRect();
          const place = el.firstElementChild.getBoundingClientRect();
          const country = el.lastElementChild.getBoundingClientRect();
          return { below: place.top >= line.bottom - 1,
            smaller: parseFloat(getComputedStyle(el).fontSize) < parseFloat(getComputedStyle(venue).fontSize),
            stacked: place.bottom <= country.top + 1 && Math.abs(place.right - country.right) < 1,
            inline: Math.abs(place.top - country.top) < 1 && country.left > place.right };
        });
        expect(layout.below).toBe(true);
        expect(layout.smaller).toBe(true);
        expect(width > 720 ? layout.stacked : layout.inline).toBe(true);
      }
      await expectCvPublicationAlignment(cv, width);
      const download = cv.locator('a[download]');
      await expect(download).toHaveAccessibleName(slug === 'CV_zh' ? '下载英文简历 PDF' : 'Download PDF');
      const [contents, pdf] = await Promise.all([cv.locator('header nav').boundingBox(), download.boundingBox()]);
      expect(pdf.x).toBeGreaterThanOrEqual(contents.x + contents.width);
      expect(pdf.height).toBeGreaterThanOrEqual(44);
      expect(Math.abs(contents.y + contents.height / 2 - pdf.y - pdf.height / 2)).toBeLessThan(1);
      for (let index = 2; index < 7; index++) {
        const row = cv.locator('[data-cv-paper]').nth(index);
        await expect(row.locator('a.publication-resource-link svg')).toHaveCount(3);
        const icons = await row.locator('a.publication-resource-link svg').evaluateAll(elements => elements.map(element => element.dataset.linkIcon));
        expect(icons).toEqual(['openreview', 'arxiv', index === 4 ? 'publisher' : 'code']);
      }
      const profilePath = basePath + (slug === 'CV_zh' ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/');
      await expect(cv.locator('header h2 a')).toHaveAttribute('href', profilePath);
      await expect(cv.locator('[data-cv-paper] strong a[href="' + profilePath + '"]')).toHaveCount(8);
      const destinations = await cv.locator('[data-cv-title] a[href*="/wiki/"]').evaluateAll(links => links.map(a => a.pathname));
      expect(new Set(destinations).size).toBe(7);
      expect(destinations.every(href => href.endsWith('_zh/') === (slug === 'CV_zh'))).toBe(true);
      const manuscript = cv.locator('[data-cv-paper="8"]');
      await expect(manuscript).toContainText('DeCenter: Decentralized Learning as Optimal Transport for Barycentric Multi-Prototype Classification');
      await expect(manuscript).toContainText(slug === 'CV_zh' ? '仅与邻居通信' : 'communicate only with neighbors');
      await expect(manuscript).toContainText(slug === 'CV_zh' ? '在审。' : 'Under review.');
      await expect(manuscript.locator('a:not(.wiki-profile-link)')).toHaveCount(0);
      for (const [number, id] of [[1, 'F6JfzMBdJT'], [2, 'hPMK4TNqK6']]) {
        const row = cv.locator('[data-cv-paper="' + number + '"]');
        await expect(row).toContainText('ICLR 2027');
        const resources = row.locator('a.publication-resource-link');
        await expect(resources).toHaveCount(number === 1 ? 3 : 1);
        await expect(resources.first()).toHaveAttribute('href', 'https://openreview.net/forum?id=' + id);
        if (number === 1) {
          await expect(resources.nth(1)).toHaveAttribute('href', 'https://arxiv.org/abs/2612.35021');
          await expect(resources.nth(2)).toHaveAttribute('href', 'https://github.com/XinbaoQiao/Decentralized-Free-Support-Wasserstein-Barycenter');
        }
      }
      const expectedName = slug === 'CV_zh' ? '乔鑫宝' : 'Xinbao Qiao';
      await expect(cv.locator('h2')).toContainText(expectedName);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '教育经历' : 'Education' })).toHaveCount(1);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '研究经历' : 'Experience' })).toHaveCount(1);
      await expect(cv.getByRole('heading', { name: slug === 'CV_zh' ? '精选论文' : 'Selected Publications' })).toHaveCount(1);
      if (slug === 'CV_zh') {
        await expect(cv).toContainText('新加坡国立大学重庆研究院全职科研实习');
        await expect(areas).toHaveText(['AI 与网络', '以数据为中心的机器学习', '可信 AI']);
        await expect(cv.locator('[data-cv-paper="7"]')).toContainText('沈卓洋');
        await expect(cv.locator('[data-cv-paper="7"]')).not.toContainText('Zhuoyang Shen');
      } else {
        await expect(cv).toContainText('Full-Time Research Internship at NUS (Chongqing) Research Institute');
        await expect(areas).toHaveText(['AI and Networks', 'Data-Centric ML', 'Trustworthy AI']);
      }
      await expectNoPageOverflow(page);
      if (width === 1440 && slug === 'CV_zh') {
        await cv.locator('[data-cv-paper="1"]').scrollIntoViewIfNeeded();
        await captureScreenshot(cv.locator('[data-cv-paper="1"]'), 'cv-zh-publication-links.png');
      }
      await page.emulateMedia({ media: 'print' });
      await expect(cv.locator('a[download]')).toBeHidden();
      await expect(cv.locator('a[href="#cv-experience"]')).toBeHidden();
      await expect(cv.locator('[data-cv-areas]')).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
}

for (const width of [320, 390, 450, 768, 1440]) {
  test(`Compact previews follow the selected paper and language at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 960 });
    await page.clock.setFixedTime(new Date('2026-12-18T03:00:00Z'));
    await page.goto(basePath + '/', { waitUntil: 'networkidle' });
    const news = page.locator('#portal-news');
    await news.locator('> summary').click();
    await expect(news.locator('.wiki-portal-view-switcher a')).toHaveCount(0);
    const entries = news.locator('li:has([data-paper-acceptance])');
    await expect(entries).toHaveCount(5);
    for (const language of ['en', 'zh']) {
      if (language === 'zh') await page.locator('.wiki-search-language-seg').getByRole('button', { name: '中文' }).click();
      const names = news.locator('li > div > p > a.wiki-profile-link');
      await expect(names).toHaveText(Array(2).fill(language === 'zh' ? '乔鑫宝' : 'Xinbao Qiao'));
      for (const name of await names.all()) {
        await expect(name).toHaveCSS('display', 'inline');
        const sharesLine = await name.evaluate(link => {
          const range = document.createRange();
          range.selectNodeContents(link.nextSibling);
          const next = range.getClientRects()[0];
          const box = link.getBoundingClientRect();
          return next.top < box.bottom && next.bottom > box.top;
        });
        expect(sharesLine, 'The profile link and the following words share the first line').toBe(true);
      }
      const seen = new Set();
      let column;
      for (const entry of await entries.all()) {
        const reader = entry.locator('[data-paper-acceptance]');
        if (!await reader.evaluate(el => el.open)) await reader.locator('summary').click();
        const region = reader.getByRole('region');
        const figures = reader.locator('figure');
        await region.press('Home');
        for (const [index, figure] of (await figures.all()).entries()) {
          if (index) await region.press('ArrowRight');
          await expect(figure).toBeVisible();
          const slug = await figure.getAttribute('data-paper-slug');
          const localized = slug + (language === 'zh' ? '_zh' : '');
          const { data } = matter(fs.readFileSync(path.join('wiki', localized + '.md'), 'utf8'));
          const summary = reader.locator('[data-paper-summary]');
          await expect(summary).toHaveCount(1);
          await expect(summary).toHaveText(data.summary);
          await expect(entry.locator('a[href$="/wiki/' + localized + '/"]')).toHaveCount(1);
          await expect(reader.locator('img')).toHaveCount(1);
          const layout = await expectCompactAlignment(figure);
          column ??= layout.column;
          expect(Math.abs(layout.column - column), slug + ' shared text column').toBeLessThanOrEqual(1);
          if (width === 390) expect(layout.summaryBeside).toBe(true);
          seen.add(slug);
        }
      }
      expect(seen.size).toBe(7);
      await expectNoPageOverflow(page);
    }
  });
}

test('Changing language keeps open paper previews and the selected paper in both views', async ({ page }) => {
  const errors = captureErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const news = page.locator('#portal-news');
  await news.locator('> summary').click();
  const batches = news.locator('li:has([data-paper-acceptance])');
  const selected = [batches.first(), batches.last()];
  const slugs = ['EviCon', 'DynFrs'];
  await selected[1].locator('summary').click();
  for (const batch of selected) {
    await batch.locator('figure:visible img').evaluate(img => img.decode());
    await batch.getByRole('region').press('End');
    await batch.locator('figure:visible img').evaluate(img => img.decode());
  }
  for (const [language, suffix] of [['中文', '_zh'], ['EN', '']]) {
    if (!suffix) {
      await news.getByRole('button', { name: '详细', exact: true }).click();
      await expect(news).toHaveAttribute('data-updates-view', 'detailed');
    }
    await page.locator('.wiki-search-language-seg').getByRole('button', { name: language, exact: true }).click();
    await expect(news.locator('[data-paper-acceptance][open]')).toHaveCount(2);
    for (const [i, batch] of selected.entries()) {
      const figure = batch.locator('figure:visible');
      await expect(figure).toHaveAttribute('data-paper-slug', slugs[i]);
      await expect(figure.locator('a[href$="/wiki/' + slugs[i] + suffix + '/"]')).toBeVisible();
      await expect(batch.locator('output')).toHaveText('2 / 2');
      if (suffix) await expectCompactAlignment(figure);
      else await expect(figure.locator('[data-paper-highlight]')).toContainText(synopsis(slugs[i]));
    }
  }
  await expectNoPageOverflow(page);
  expect(errors).toEqual([]);
});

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
    await expect(page.locator('.wiki-search input')).toHaveAttribute('placeholder', language === 'zh' ? '搜索词条' : 'Title or topic');
    await expect(edition.locator('[data-paper-acceptance] img')).toHaveCount(1);
    for (const disclosure of await edition.locator('[data-paper-acceptance]').all()) {
      if (await disclosure.getAttribute('open') === null) await disclosure.locator('summary').click();
    }
    await expect(edition.locator('[data-paper-acceptance] img')).toHaveCount(5);
    const visited = new Set();
    for (const item of await edition.locator('[data-paper-acceptance]').all()) {
      const active = item.locator('figure:visible');
      await expect(active).toHaveCount(1);
      await expectCompactAlignment(active);
      visited.add(await active.getAttribute('data-paper-slug'));
      const pager = item.locator('[data-paper-navigation]');
      if (await pager.count()) {
        await pager.getByRole('button').last().click();
        await expect(item.locator('img')).toHaveCount(1);
        await expectCompactAlignment(active);
        visited.add(await active.getAttribute('data-paper-slug'));
      }
    }
    expect(visited.size).toBe(7);
    await expectNoPageOverflow(page);
  }
  await expect(page.locator('[data-paper-acceptance] img')).toHaveCount(10);
  expect(errors).toEqual([]);
});


for (const width of [320, 390, 768, 1440]) {
  test('Research areas disclose their own subareas and problems at ' + width + 'px in both languages', async ({ page }) => {
    const errors = captureErrors(page);
    await page.setViewportSize({ width, height: 844 });
    for (const suffix of ['_zh', '']) {
      const wiki = key => basePath + '/wiki/' + key + suffix + '/';
      await page.goto(wiki('Research'), { waitUntil: 'networkidle' });
      const guide = page.locator('[data-research-guide]');
      await expect(guide.locator('[data-guide-area]')).toHaveCount(3);
      await expect(guide.locator('[data-subarea]')).toHaveCount(8);
      await expect(guide.locator('select, [data-comparison]')).toHaveCount(0);
      await expect(guide.locator('[data-guide-area] > div > img:visible')).toHaveCount(3);
      await expect(guide.locator('[data-guide-area] > div > p:visible')).toHaveCount(3);
      await expect(guide.locator('[data-subarea]:visible')).toHaveCount(0);
      await expect(guide.locator('summary:visible')).toHaveCount(3);
      await expectNoPageOverflow(page);
      for (const [index, count] of [2, 3, 3].entries()) {
        const area = guide.locator('[data-guide-area]').nth(index);
        const summary = area.locator('summary');
        await expect(summary).toHaveAccessibleName(new RegExp('^' + count + ' '));
        const labels = await area.locator('[data-subarea] h4').allTextContents();
        const topics = summary.locator('span > span:visible');
        await expect(topics).toHaveText(labels);
        await expect(topics.locator('svg[aria-hidden=true]:visible')).toHaveCount(count);
        const aligned = await topics.evaluateAll(nodes => nodes.every((node, index) => {
          const mark = node.querySelector('svg').getBoundingClientRect();
          const range = document.createRange();
          range.selectNodeContents(node.lastChild);
          const text = range.getBoundingClientRect();
          if (index > 0) {
            range.selectNodeContents(nodes[index - 1].lastChild);
            const previous = range.getBoundingClientRect();
            if (previous.bottom > text.top && text.left - previous.right < 8) return false;
          }
          return mark.bottom <= text.top + 1 && Math.abs(mark.left + mark.width / 2 - text.left - text.width / 2) <= 1
            && getComputedStyle(node, '::before').content === 'none' && node.scrollWidth <= node.clientWidth + 1;
        }));
        expect(aligned).toBe(true);
        if (!suffix) await expect(area.locator('h3 + p')).toHaveText(/^[A-Z].*\.$/);
        await summary.click();
        await expect(area.locator('[data-subarea]:visible')).toHaveCount(count);
        await expect(guide.locator('details[open]')).toHaveCount(index + 1);
        await expectNoPageOverflow(page);
      }
      await expect(page).toHaveURL(url => url.searchParams.get('guide')?.split(',').length === 3);
      await expect(guide.locator('[data-subarea="data-acquisition"] a[href="' + wiki('Collaborative_Evaluation') + '"]')).toBeVisible();
      await expect(guide.locator('[data-subarea="networks-for-ai"] a[href="' + wiki('Distributed_Wasserstein_Barycenter') + '"]')).toBeVisible();
      await expect(guide.locator('[data-subarea] img')).toHaveCount(8);
      await expect(guide.locator('[data-guide-area]').last().locator('h3 a')).toHaveAttribute('href', wiki('Trustworthy_AI'));
      await expect(guide.locator('#reliability a[href="' + wiki('LLM_Reliability') + '"]')).toBeVisible();
      await expect(guide.locator('#interpretability a, #controllability a')).toHaveCount(2);
      await expectNoPageOverflow(page);
      await guide.locator('#ai-for-networks a').click();
      await expect(page).toHaveURL(url => url.pathname === wiki('AI_and_Networks') && !!url.hash);
      const heading = page.locator('.wiki-body > h2').first();
      await expect(heading).toBeInViewport({ ratio: 1 });
      await expect.poll(() => heading.evaluate(h => {
        const nav = document.querySelector('.wiki-article-contents');
        const bottom = getComputedStyle(nav).position === 'sticky' ? nav.getBoundingClientRect().bottom : 0;
        return h.getBoundingClientRect().top >= bottom - 1 && h.id === decodeURIComponent(location.hash.slice(1));
      })).toBe(true);
      const returnToGuide = async () => {
        // Check the destination artwork before Back can abort an in-flight preview.
        const preview = page.locator('.entry-figure-topic .entry-visual img');
        if (await preview.count()) {
          await preview.first().evaluate(image => image.decode());
          expect(await preview.first().evaluate(image => image.naturalWidth)).toBeGreaterThan(0);
        }
        await page.goBack();
        await expect(guide).toBeVisible();
        await expect(guide.locator('details[open]')).toHaveCount(3);
        // Back navigation remounts the overview. Confirm the images loaded
        // before following another link or switching languages.
        const images = guide.locator('[data-subarea] img');
        await checkSubareaArtwork(images);
      };
      await returnToGuide();
      const papers = new Set();
      const problems = ['Distributed_Learning','Distributed_Wasserstein_Barycenter','Collaborative_Evaluation','Synthetic_Data_and_Model_Collapse','Data_Selection','Machine_Unlearning','LLM_Reliability','Fairness_and_Robustness'];
      for (const key of problems) {
        const target = wiki(key);
        await page.locator('.wiki-body a[href="' + target + '"]').first().click();
        await expect(page.locator('[data-problem="' + key + '"]')).toBeVisible();
        const steps = page.locator('#guide-steps');
        const parallel = ['LLM_Reliability', 'Fairness_and_Robustness'].includes(key);
        await expect(steps.locator('img')).toHaveCount(parallel ? 2 : 3);
        await expect(steps.locator('svg')).toHaveCount(parallel ? 0 : 2);
        await expect(page.locator('.topic-path a[href*="#project-"]').first()).toBeVisible();
        for (const item of await page.locator('.wiki-body a[href*="/wiki/"]').all()) {
          const href = await item.getAttribute('href');
          if (/\/(DynFrs|Decentralized_Free|EviCon|Hessian_Free|Soft_Weighted|Illusory_Pattern|When_Sample)/.test(href)) {
            expect(href.endsWith('_zh/')).toBe(Boolean(suffix));
            papers.add(href);
          }
        }
        await expectNoPageOverflow(page);
        await returnToGuide();
      }
      expect(papers.size).toBe(7);
    }
    await page.goto(basePath + '/wiki/Research_zh/?guide=Collaborative_Evaluation', { waitUntil: 'commit' });
    await expect(page).toHaveURL(url => url.pathname === basePath + '/wiki/Collaborative_Evaluation_zh/' &&
      url.searchParams.get('guide') === 'Collaborative_Evaluation' && url.hash === '#problem-heading', { timeout: 12000 });
    await expect(page.locator('#problem-heading')).toBeInViewport();
    const switcher = page.locator('[data-comparison] button');
    const first = await page.locator('#guide-steps img').first().getAttribute('src');
    await switcher.last().click();
    await expect(switcher.last()).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#guide-steps img').first()).toHaveAttribute('src', first);
    const toggle = page.locator('a.lang-toggle:visible').first();
    await expect(toggle).toHaveAttribute('href', basePath + '/wiki/Collaborative_Evaluation/?guide=Collaborative_Evaluation.alternate#problem-heading');
    await toggle.click();
    await expect(page.locator('#problem-heading')).toBeInViewport();
    await expect(switcher.last()).toHaveAttribute('aria-pressed', 'true');
    await switcher.first().click();
    await expect(switcher.first()).toHaveAttribute('aria-pressed', 'true');
    expect(errors).toEqual([]);
  });
}

for (const [width, suffix] of [[390, '_zh'], [1440, '']]) {
  test('Publication filters animate locally, preserve focus and settle on the last year at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await page.goto(basePath + '/wiki/Publications' + suffix + '/', { waitUntil: 'networkidle' });
    const filters = page.locator('.publication-years');
    const note = page.locator('.publication-authorship-note');
    await expect(note).toBeVisible();
    const year = value => filters.getByRole('button', { name: value, exact: true });
    const rows = page.locator('.publication-results tbody tr');
    const alignment = await rows.evaluateAll(items => items.map(row => {
      const firstLine = link => {
        const range = document.createRange();
        range.selectNodeContents(document.createTreeWalker(link, NodeFilter.SHOW_TEXT).nextNode());
        const rect = range.getClientRects()[0];
        return (rect.top + rect.bottom) / 2;
      };
      const title = row.cells[0].querySelector('strong a');
      const venue = row.cells[1].querySelector('a');
      const summary = row.cells[0].querySelector('em');
      const size = el => parseFloat(getComputedStyle(el).fontSize);
      return { dy: Math.abs(firstLine(title) - firstLine(venue)), distinct: size(title) > size(summary) };
    }));
    for (const row of alignment) {
      expect(row.distinct).toBe(true);
      if (width > 720) expect(row.dy).toBeLessThanOrEqual(1.5);
    }
    if (width <= 720) {
      // Simulate a network chunk boundary between a title and its venue.
      const state = await rows.first().evaluate(row => {
        const partial = row.cloneNode(false);
        const title = row.cells[0].cloneNode(true);
        partial.append(title);
        row.after(partial);
        const pending = title.getClientRects().length;
        partial.append(row.cells[1].cloneNode(true));
        const complete = title.getBoundingClientRect().top >= partial.cells[1].getBoundingClientRect().bottom;
        partial.remove();
        return { pending, complete };
      });
      expect(state).toEqual({ pending: 0, complete: true });
    }
    const start = await filters.boundingBox();
    const sample = async button => button.evaluate(async control => {
      const filters = control.parentElement;
      const list = document.querySelector('.publication-results');
      const frame = () => new Promise(requestAnimationFrame);
      const read = () => {
        const body = list.querySelector('tbody');
        const style = getComputedStyle(body);
        return { x: new DOMMatrixReadOnly(style.transform).m41, opacity: Number(style.opacity),
          rows: body.rows.length, top: list.getBoundingClientRect().top };
      };
      const phase = async () => {
        const animations = list.getAnimations({ subtree: true });
        const movement = animations.find(a => a.effect.target.tagName === 'TBODY');
        if (!movement) throw Error('Expected an active list transition');
        movement.pause();
        movement.currentTime = movement.effect.getTiming().duration * .4;
        const position = read();
        movement.play();
        await movement.finished;
        return position;
      };
      control.focus();
      control.click();
      await frame();
      const marker = getComputedStyle(filters, '::before');
      const shadow = marker.boxShadow;
      const tapHighlight = getComputedStyle(control).webkitTapHighlightColor;
      const exit = await phase();
      for (let i = 0; i < 30 && list.getAttribute('aria-busy') === 'true'; i++) await frame();
      const enter = await phase();
      await frame();
      return { exit, enter, shadow, tapHighlight, end: read() };
    });
    const forward = await sample(year('2027'));
    expect(forward.shadow).toBe('none');
    if (forward.tapHighlight) expect(forward.tapHighlight).toBe('rgba(0, 0, 0, 0)');
    expect(forward.exit.rows).toBe(7);
    expect(forward.exit.x).toBeLessThan(-1);
    expect(forward.enter.rows).toBe(2);
    expect(forward.enter.x).toBeGreaterThan(1);
    expect(forward.enter.opacity).toBeGreaterThan(0);
    expect(forward.enter.opacity).toBeLessThan(1);
    expect(forward.end.x).toBe(0);
    expect(forward.end.top).toBeCloseTo(forward.exit.top, 0);
    await expect(year('2027')).toBeFocused();
    await expect(note).toBeHidden();
    await expect(rows).toHaveCount(2);
    const back = await sample(filters.getByRole('button').first());
    expect(back.exit.x).toBeGreaterThan(1);
    expect(back.enter.x).toBeLessThan(-1);
    expect(back.end.rows).toBe(7);
    await filters.evaluate(root => {
      const options = root.querySelectorAll('button');
      for (const i of [0, 3, 1, 0, 2]) options[i].click();
    });
    await expect(year('2026')).toHaveAttribute('aria-pressed', 'true');
    await expect(note).toBeVisible();
    await expect(rows).toHaveCount(3);
    await expect.poll(() => page.locator('.publication-results').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
    expect(Math.abs((await filters.boundingBox()).y - start.y)).toBeLessThan(1);
    await year('2027').click();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(rows).toHaveCount(2);
    await expect(page.locator('.publication-results')).toHaveAttribute('aria-busy', 'false');
    await year('2025').click();
    await expect(note).toBeHidden();
    expect(await page.locator('.publication-results').evaluate(el => el.getAnimations({ subtree: true }).length)).toBe(0);
    await filters.getByRole('button').first().click();
    await expect(rows).toHaveCount(7);
    await expect(note).toBeVisible();
    await expectNoPageOverflow(page);
  });
}
