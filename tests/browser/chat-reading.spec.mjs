import { expect, test } from '@playwright/test';

const base = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
const chat = `${base}/api/chat-with-xinbao/`;
test.use({ userAgent: 'xinbaopedia-deployment-browser-qa/1' });

test('first chat tap acknowledges input while its script is still in flight', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({ json: { enabled: false, cells: [] } }));
  await page.route(url => url.pathname === chat, route => route.fulfill({ json: { limit: 10, remaining: 10 } }));
  await page.goto(base + '/wiki/Research_zh/', { waitUntil: 'networkidle' });
  let resume;
  const gate = new Promise(resolve => { resume = resolve; });
  await page.route(url => url.pathname.includes('/_next/static/chunks/') && url.pathname.endsWith('.js'), async route => {
    await gate;
    await route.continue();
  });
  const trigger = page.locator('.chat-xinbao-trigger');
  try {
    await trigger.evaluate(button => button.click());
    await expect(trigger).toHaveAttribute('aria-busy', 'true');
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(trigger.locator('svg')).toBeVisible();
  } finally {
    resume();
  }
  await expect(page.locator('.chat-xinbao-shell textarea')).toBeEditable();
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  await expect(trigger).not.toHaveAttribute('aria-busy');
});

for (const zh of [false, true]) {
  test(`Research chat follows the area order in ${zh ? 'Chinese' : 'English'}`, async ({ page }) => {
    await page.setViewportSize(zh ? { width: 320, height: 568 } : { width: 1440, height: 900 });
    await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({ json: { enabled: false, cells: [] } }));
    await page.route(url => url.pathname === chat + 'complete/', route => route.fulfill({ json: { suggestion: '' } }));
    await page.route(url => url.pathname === chat, route => route.fulfill({ json: { limit: 10, remaining: 10 } }));
    await page.goto(base + '/wiki/Research' + (zh ? '_zh' : '') + '/', { waitUntil: 'networkidle' });
    const labels = await page.locator('[data-guide-area] h3 a').allTextContents();
    expect(labels).toHaveLength(3);
    await page.locator('.chat-xinbao-trigger').click();
    const intro = page.locator('.chat-xinbao-intro a');
    await expect(intro).toHaveText(zh ? '乔鑫宝' : 'Xinbao Qiao');
    await expect(intro).toHaveAttribute('href', base + (zh ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/'));
    const examples = page.locator('.chat-xinbao-quick-reply');
    await expect(examples).toHaveCount(4);
    await expect(examples.first()).toContainText(zh ? '研究方向' : 'research interests');
    for (let i = 0; i < labels.length; i++) await expect(examples.nth(i + 1)).toContainText(labels[i]);
    const draft = (await examples.last().textContent()).trim();
    await examples.last().click();
    await expect(page.locator('.chat-xinbao-shell textarea')).toHaveValue(draft);
  });

  test(`editable paper questions, citations and follow-ups in ${zh ? 'Chinese' : 'English'}`, async ({ page }) => {
    await page.setViewportSize(zh ? { width: 320, height: 568 } : { width: 1440, height: 900 });
    const suffix = zh ? '_zh' : '';
    const href = `${base}/wiki/Research${suffix}/`;
    const title = zh ? '研究' : 'Research';
    const source = { href, title, section: '', chunkId: 'Research#overview', slug: 'Research' };
    const requests = [];
    const issues = [];
    page.on('pageerror', error => issues.push(error.message));
    page.on('requestfailed', request => issues.push([request.url(), request.failure()?.errorText]));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'clipboard', { value: { writeText: async text => { window.copiedAnswer = text; } } });
    });
    await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({ json: { enabled: false, cells: [] } }));
    await page.route(url => url.pathname === chat + 'complete/', route => route.fulfill({ json: { suggestion: '' } }));
    await page.route(url => url.pathname === chat, async route => {
      if (route.request().method() === 'GET') {
        return route.fulfill({ json: { remaining: 10, limit: 10, meta: { modelApiConfigured: true } } });
      }
      requests.push(route.request().postDataJSON());
      return route.fulfill({ json: {
        reply: (zh ? '乔鑫宝' : 'Xinbao Qiao') + ' **Evidence [1]**. [2] [3]\n\n`code [1]` and $x[1]$',
        sources: [source, { ...source, href: '//outside.invalid/wiki/example', chunkId: 'bad' }, { ...source, chunkId: 'other', title: 'AI', href: base + '/wiki/Trustworthy_AI' + suffix + '/' }],
        limit: 10, remaining: 10 - requests.length
      } });
    });
    await page.goto(`${base}/wiki/EviCon${suffix}/`, { waitUntil: 'networkidle' });
    const trigger = page.locator('.chat-xinbao-trigger');
    await trigger.click();
    const dialog = page.locator('.chat-xinbao-shell');
    const draft = dialog.locator('textarea');
    const starter = dialog.locator('.chat-xinbao-quick-reply').first();
    await expect(starter).toContainText('EviCon');
    const question = (await starter.textContent()).trim();
    await starter.click();
    await expect(draft).toBeFocused();
    await expect(draft).toHaveValue(question);
    expect(requests).toEqual([]);
    await draft.fill(question + ' (EviCon)');
    await dialog.locator('button[type=submit]').click();
    const notes = dialog.locator('.chat-xinbao-notes');
    await expect(notes).toBeVisible();
    expect(requests).toHaveLength(1);
    expect(requests[0].message).toBe(question + ' (EviCon)');
    await expect(dialog.locator('.wiki-profile-link')).toHaveAttribute('href', base + (zh ? '/wiki/Qiao_Xinbao_zh/' : '/wiki/Xinbao_Qiao/'));
    await expect(dialog.locator('.chat-xinbao-citation')).toHaveCount(2);
    await expect(dialog.locator('.chat-xinbao-citation').first()).toHaveAttribute('href', href);
    await expect(dialog.locator('.chat-xinbao-citation').last()).toHaveText('[3]');
    await expect(dialog.locator('code')).toHaveText('code [1]');
    await expect(notes.locator('nav')).toBeHidden();
    await notes.locator('.chat-xinbao-copy').click();
    expect(await page.evaluate(() => window.copiedAnswer)).toContain(new URL(href, page.url()).href);
    await notes.locator('summary').click();
    await expect(notes.locator('nav a')).toHaveCount(2);
    await expect(notes.locator('nav button').first()).toBeInViewport({ ratio: 0.8 });
    await notes.locator('nav button').first().click();
    await expect(draft).toHaveValue(zh ? '关于研究，' : 'Regarding Research, ');
    await expect(notes.locator('nav button')).toHaveCount(0);
    await expect(draft).toBeFocused();
    await expect(dialog.locator('.chat-xinbao-messages')).toHaveJSProperty('scrollLeft', 0);
    expect(requests).toHaveLength(1);
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(draft).toHaveValue(zh ? '关于研究，' : 'Regarding Research, ');
    await dialog.locator('.chat-xinbao-citation').first().click();
    await expect(page).toHaveURL(url => url.pathname === href);
    await expect(dialog).toBeHidden();
    await page.waitForLoadState('networkidle');
    expect(issues).toEqual([]);
  });

  test(`paper follow-ups stay local to the current chat in ${zh ? 'Chinese' : 'English'}`, async ({ page }) => {
    const suffix = zh ? '_zh' : '';
    const paper = 'EviCon' + suffix;
    const requests = [];
    const source = slug => ({ slug, title: slug, section: 'Results', chunkId: slug + '#results', href: base + '/wiki/' + slug + '/' });
    await page.setViewportSize(zh ? { width: 320, height: 568 } : { width: 1440, height: 900 });
    await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({ json: { enabled: false, cells: [] } }));
    await page.route(url => url.pathname === chat + 'complete/', route => route.fulfill({ json: { suggestion: '' } }));
    await page.route(url => url.pathname === chat, route => {
      if (route.request().method() === 'GET') return route.fulfill({ json: { limit: 10, remaining: 10 } });
      requests.push(route.request().postDataJSON());
      const sources = [source(paper)];
      const pair = [paper, 'DynFrs' + suffix];
      if (requests.length === 3) sources.unshift(source(pair[1])); // citation order differs from the question
      if (requests.length === 5) sources[0] = source(pair[1]);
      return route.fulfill({ json: {
        reply: (zh ? '纠正错误和放弃正确答案应分开统计。' : 'Count corrections and lost correct answers separately.') +
          (sources.length === 1 ? ' [1]' : ' [1][2]'), sources, limit: 10, remaining: 10 - requests.length,
        followUpSlugs: requests.length >= 3 ? pair : undefined,
        followUpFocus: requests.length === 4 ? 'results' : 'paper-overview'
      } });
    });
    await page.goto(base + '/wiki/Research' + suffix + '/', { waitUntil: 'networkidle' });
    await page.locator('.chat-xinbao-trigger').click();
    const dialog = page.locator('.chat-xinbao-shell');
    const questions = zh ? ['介绍 EviCon', '实验怎么做的？', '和 DynFrs 比呢？', '前者的具体数据呢？', '后者呢？'] :
      ['Tell me about EviCon', 'How did they test it?', 'Compare with DynFrs', 'What were the numbers for the first paper?', 'And the latter?'];
    const send = async (message, count) => {
      await dialog.locator('textarea').fill(message);
      await dialog.locator('button[type=submit]').click();
      await expect(dialog.locator('.chat-xinbao-message.assistant')).toHaveCount(count);
    };
    for (const [i, question] of questions.entries()) await send(question, i + 1);
    await dialog.locator('.chat-xinbao-new-chat').click();
    await send(questions[0], 1);
    expect(requests.map(item => item.followUpSlug)).toEqual([undefined, paper, paper, undefined, paper, undefined]);
    expect(requests[3].followUpSlugs).toEqual([paper, 'DynFrs' + suffix]);
    expect(requests[4].followUpSlugs).toEqual(requests[3].followUpSlugs);
    expect(requests[4].followUpFocus).toBe('results');
    expect(requests[5].followUpSlugs).toBeUndefined();
    expect(requests[5].followUpFocus).toBeUndefined();
    expect(requests[5].conversationId).not.toEqual(requests[0].conversationId);
    expect(requests[5].followUpChunks).toBeUndefined();
    expect(requests[1].followUpFocus).toBe('paper-overview');
    expect(requests[1].followUpChunks).toEqual([paper + '#results']);
    expect(requests[3].followUpChunks).toEqual(['DynFrs' + suffix + '#results', paper + '#results']);
    expect(Object.keys(requests[1]).sort()).toEqual(['conversationId', 'followUpChunks', 'followUpFocus', 'followUpSlug', 'language', 'message']);
    expect(requests[1].message).toBe(questions[1]);
  });
}

test('a quick edit to a suggested question keeps the reader’s selection', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.route(url => url.pathname === base + '/api/site-activity/v2/', route => route.fulfill({ json: { enabled: false, cells: [] } }));
  await page.route(url => url.pathname === chat, route => route.fulfill({ json: { remaining: 10, limit: 10 } }));
  await page.goto(base + '/wiki/EviCon_zh/', { waitUntil: 'networkidle' });
  await page.locator('.chat-xinbao-trigger').click();
  const starter = page.locator('.chat-xinbao-quick-reply').first();
  await expect(starter).toBeEnabled();
  const selection = await starter.evaluate(async button => {
    button.click();
    await Promise.resolve();
    const draft = document.querySelector('#chat-with-xinbao-input');
    const end = draft.selectionStart === draft.value.length && draft.value.length > 0;
    draft.setSelectionRange(0, 2);
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    return [end, draft.selectionStart, draft.selectionEnd];
  });
  expect(selection).toEqual([true, 0, 2]);
});
