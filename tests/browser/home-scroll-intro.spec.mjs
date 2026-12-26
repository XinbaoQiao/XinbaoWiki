import {test, expect} from '@playwright/test';

async function collapseHomepage(page) {
  const collapse = page.getByRole('button', {name: 'Collapse homepage sections', exact: true});
  if (await collapse.isVisible().catch(() => false)) {
    await collapse.click();
  }
  await expect.poll(() =>
    page.evaluate(() =>
      Boolean(document.querySelector('#portal-directory[open], #portal-news[open], #portal-activity[open]'))
    )
  ).toBe(false);
}

test('collapsed name-only homepage enters intro after a short deliberate wheel', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto('/', {waitUntil: 'networkidle'});
  await collapseHomepage(page);
  await expect(page.locator('.wiki-home-scroll-intro')).toHaveAttribute('data-hint-visible', '1');

  const nav = page.waitForURL(/\/wiki\/Xinbao_Qiao\/?$/, {timeout: 5000});
  for (let i = 0; i < 3; i += 1) {
    await page.mouse.wheel(0, 100);
    await page.waitForTimeout(30);
  }
  await nav;
  await expect(page).toHaveURL(/\/wiki\/Xinbao_Qiao\/?$/);
});

test('collapsed narrow viewport enters intro after a short wheel (touch thresholds)', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/', {waitUntil: 'networkidle'});
  await collapseHomepage(page);
  await expect(page.locator('.wiki-home-scroll-intro')).toHaveAttribute('data-touch-ui', '1');
  // The academic landing page can scroll; the intro gesture starts at its bottom.
  await page.evaluate(() => window.scrollTo(0, document.scrollingElement.scrollHeight));

  const nav = page.waitForURL(/\/wiki\/Xinbao_Qiao\/?$/, {timeout: 5000});
  await page.mouse.wheel(0, 100);
  await page.waitForTimeout(40);
  await page.mouse.wheel(0, 100);
  await nav;
  await expect(page).toHaveURL(/\/wiki\/Xinbao_Qiao\/?$/);
});

test('expanded Browse mid-page wheel does not jump into intro', async ({page}) => {
  await page.setViewportSize({width: 1440, height: 900});
  await page.goto('/', {waitUntil: 'networkidle'});
  await page.locator('#portal-directory > summary').click();
  await expect(page.locator('#portal-directory')).toHaveAttribute('open', '');
  await page.waitForTimeout(400);

  const mid = await page.evaluate(() => {
    const scrolling = document.scrollingElement || document.documentElement;
    const maxScroll = Math.max(0, scrolling.scrollHeight - scrolling.clientHeight);
    const target = Math.round(Math.max(40, Math.min(maxScroll * 0.25, maxScroll - 120)));
    window.scrollTo(0, target);
    return {
      maxScroll,
      scrollTop: (document.scrollingElement || document.documentElement).scrollTop
    };
  });
  expect(mid.maxScroll).toBeGreaterThan(120);
  expect(mid.scrollTop).toBeLessThan(mid.maxScroll - 80);

  for (let i = 0; i < 3; i += 1) {
    await page.mouse.wheel(0, 80);
    await page.waitForTimeout(40);
  }

  const after = await page.evaluate(() => ({
    path: location.pathname,
    progress: document.querySelector('.wiki-home-scroll-intro')?.getAttribute('data-progress'),
    scrollTop: (document.scrollingElement || document.documentElement).scrollTop,
    maxScroll: Math.max(
      0,
      (document.scrollingElement || document.documentElement).scrollHeight -
        (document.scrollingElement || document.documentElement).clientHeight
    )
  }));
  expect(after.path).toBe('/');
  expect(Number(after.progress || 0)).toBeLessThan(0.08);
  expect(after.scrollTop).toBeLessThan(after.maxScroll - 40);
});

async function prepareCollapsedMobile(page) {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/', {waitUntil: 'networkidle'});
  await collapseHomepage(page);
  await expect(page.locator('.wiki-home-scroll-intro')).toHaveAttribute('data-touch-ui', '1');
  // The academic landing page can scroll; the intro gesture starts at its bottom.
  await page.evaluate(() => window.scrollTo(0, document.scrollingElement.scrollHeight));
}

async function hintSwipeOrigin(page) {
  return page.locator('.wiki-home-scroll-intro').evaluate((el) => {
    const box = el.getBoundingClientRect();
    return {
      x: Math.round(box.left + box.width / 2),
      y: Math.round(box.top + Math.min(20, Math.max(8, box.height / 2)))
    };
  });
}

async function dispatchSwipe(page, {startX, startY, endX, endY, steps = 10, stepDelay = 16}) {
  await page.evaluate(async ({startX, startY, endX, endY, steps, stepDelay}) => {
    const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
    const target = document.elementFromPoint(startX, startY) || document.body;
    const fire = (type, x, y, touching) => {
      const touch = new Touch({
        identifier: 1,
        target,
        clientX: x,
        clientY: y,
        screenX: x,
        screenY: y,
        pageX: x + window.scrollX,
        pageY: y + window.scrollY,
        radiusX: 2.5,
        radiusY: 2.5,
        rotationAngle: 0,
        force: 1
      });
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true,
        cancelable: true,
        composed: true,
        touches: touching ? [touch] : [],
        targetTouches: touching ? [touch] : [],
        changedTouches: [touch]
      }));
    };
    fire('touchstart', startX, startY, true);
    for (let i = 1; i <= steps; i += 1) {
      const x = startX + ((endX - startX) * i) / steps;
      const y = startY + ((endY - startY) * i) / steps;
      fire('touchmove', x, y, true);
      await sleep(stepDelay);
    }
    fire('touchend', endX, endY, false);
  }, {startX, startY, endX, endY, steps, stepDelay});
}

test('collapsed narrow viewport does not enter intro after a small upward nudge', async ({page}) => {
  await prepareCollapsedMobile(page);
  const start = await hintSwipeOrigin(page);
  await dispatchSwipe(page, {startX: start.x, startY: start.y, endX: start.x, endY: start.y - 36, steps: 4});
  await page.waitForTimeout(500);
  expect(new URL(page.url()).pathname).toBe('/');
  const progress = await page.locator('.wiki-home-scroll-intro').getAttribute('data-progress');
  expect(Number(progress || 0)).toBeLessThan(0.5);
});

test('collapsed narrow viewport enters intro after a decisive upward swipe', async ({page}) => {
  await prepareCollapsedMobile(page);
  const start = await hintSwipeOrigin(page);
  const nav = page.waitForURL(/\/wiki\/Xinbao_Qiao\/?$/, {timeout: 5000});
  await dispatchSwipe(page, {startX: start.x, startY: start.y, endX: start.x, endY: start.y - 140, steps: 12});
  await nav;
  await expect(page).toHaveURL(/\/wiki\/Xinbao_Qiao\/?$/);
});

test('collapsed narrow viewport does not enter intro after a horizontal swipe', async ({page}) => {
  await prepareCollapsedMobile(page);
  const start = await hintSwipeOrigin(page);
  await dispatchSwipe(page, {startX: start.x, startY: start.y, endX: start.x + 160, endY: start.y - 20, steps: 8});
  await page.waitForTimeout(500);
  expect(new URL(page.url()).pathname).toBe('/');
});

test('reaching the end of a short screen does not reuse the reading swipe for navigation', async ({page}) => {
  await page.setViewportSize({width: 375, height: 550});
  await page.goto('/', {waitUntil: 'networkidle'});
  const cue = page.locator('.wiki-home-scroll-intro');
  await expect(cue).toHaveAttribute('inert', '');
  await cue.locator('a').evaluate(link => link.focus());
  await expect(cue.locator('a')).not.toBeFocused();

  // A finger is still moving when native scrolling reaches the bottom.
  await page.evaluate(() => {
    const target = document.querySelector('.wiki-portal-disclosures');
    const swipe = (type, y) => {
      const touch = new Touch({identifier: 1, target, clientX: 125, clientY: y});
      target.dispatchEvent(new TouchEvent(type, {
        bubbles: true, touches: type === 'touchend' ? [] : [touch], changedTouches: [touch]
      }));
    };
    swipe('touchstart', 410);
    window.scrollTo({top: document.scrollingElement.scrollHeight, behavior: 'instant'});
    for (const y of [340, 290, 240, 180]) swipe('touchmove', y);
    swipe('touchend', 180);
  });
  await expect(cue).not.toHaveAttribute('inert', '');
  await expect(cue).toHaveAttribute('data-progress', '0.00');
  await cue.locator('a').focus();
  await expect(cue.locator('a')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/wiki\/Xinbao_Qiao\/?$/);
});
