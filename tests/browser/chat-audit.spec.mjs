import { expect, test } from '@playwright/test';

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const activityPath = `${basePath}/api/site-activity/v2/`;
const chatPath = `${basePath}/api/chat-with-xinbao/`;
const completionPath = `${chatPath}complete/`;

test.use({ userAgent: 'xinbaopedia-deployment-browser-qa/1' });

for (const scenario of [
  { width: 1440, language: 'en' }, { width: 375, language: 'en' },
  { width: 375, language: 'zh' }, { width: 320, language: 'zh' },
]) {
  test(`chat conversation grouping at ${scenario.width}px ${scenario.language}`, async ({ page }) => {
    await page.setViewportSize({ width: scenario.width, height: 900 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('requestfailed', request => errors.push(`${request.url()}: ${request.failure()?.errorText}`));
    const requests = [];
    await page.route('https://fonts.googleapis.com/**', route => route.fulfill({ status: 200, contentType: 'text/css', body: '' }));
    await page.route(url => url.pathname === activityPath, route => route.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify(route.request().method() === 'POST' ? {} : {
        cells: [], enabled: false, generatedAt: '2026-10-19T03:00:00Z',
        period: { scope: 'lifetime', since: '2026-08-09' }, schemaVersion: 2,
        thresholds: { cell: 2, total: 2 }, uniqueBrowsersEstimate: null,
      }),
    }));
    await page.route(url => url.pathname === completionPath, route => route.fulfill({ json: { suggestion: '' } }));
    await page.route(url => url.pathname === chatPath, async route => {
      if (route.request().method() === 'POST') {
        requests.push(route.request().postDataJSON());
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ reply: 'Local audit interaction fixture. $x^2 + y^2$', remaining: 9, limit: 10, sources: [] }) });
      }
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ remaining: 10, limit: 10, meta: { modelApiConfigured: true } }) });
    });
    await page.goto(`${basePath}/`, { waitUntil: 'networkidle' });
    if (scenario.language === 'zh') await page.getByRole('group', { name: 'Search language', exact: true }).getByRole('button', { name: '中文', exact: true }).click();
    await page.locator('.chat-xinbao-trigger').click();
    const dialog = page.getByRole('dialog', { name: 'Chat with Xinbao', exact: true });
    await expect(dialog.locator('.chat-xinbao-audit-notice')).toHaveCount(0);
    expect(requests).toHaveLength(0);
    await dialog.locator('textarea').fill('First audit browser fixture');
    // Starting a new chat cancels any outstanding prediction for the previous reply.
    const prediction = page.waitForResponse(response => new URL(response.url()).pathname === completionPath);
    await dialog.getByRole('button', { name: scenario.language === 'zh' ? '发送' : 'Send', exact: true }).click();
    await expect(dialog).toContainText('Local audit interaction fixture.');
    expect(await (await prediction).finished()).toBeNull();
    const math = dialog.locator('.katex');
    await expect(math.locator('.katex-html')).toBeVisible();
    await expect(math).toHaveCSS('font-family', /KaTeX_Main/);
    await expect.poll(() => math.evaluate(async element => {
      const faces = await document.fonts.load(getComputedStyle(element).font);
      return faces.some(face => face.family === 'KaTeX_Main' && face.status === 'loaded');
    })).toBe(true);
    expect(requests).toHaveLength(1);
    expect(requests[0].conversationId).toMatch(/^[a-f0-9-]{36}$/);
    expect(requests[0].history).toBeUndefined();
    await dialog.getByRole('button', { name: scenario.language === 'zh' ? '新对话' : 'New chat', exact: true }).click();
    await dialog.locator('textarea').fill('Second audit browser fixture');
    await dialog.getByRole('button', { name: scenario.language === 'zh' ? '发送' : 'Send', exact: true }).click();
    await expect.poll(() => requests.length).toBe(2);
    expect(requests[1].conversationId).not.toBe(requests[0].conversationId);
    expect(requests[1].language).toBe(scenario.language);
    expect(errors).toEqual([]);
  });
}
