import {test,expect} from '@playwright/test';

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');
test.beforeEach(async ({ page }) => {
  await page.route(url => url.pathname === `${basePath}/api/site-activity/v2/`, route => route.fulfill({
    json: route.request().method() === 'POST' ? {} : {
      cells: [], enabled: false, schemaVersion: 2, uniqueBrowsersEstimate: null
    }
  }));
});

for(const width of [1440,390]) test(`measured disclosure opening, closing and reversal at ${width}px`,async({page})=>{
 await page.setViewportSize({width,height:1000});
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.goto(`${basePath}/`,{waitUntil:'networkidle'});
 const news=page.locator('#portal-news');
 const initialWidth=(await news.boundingBox()).width;
 const sample=async()=>news.evaluate(async el=>{
  const frames=[];const start=performance.now();
  el.querySelector(':scope > summary').click();
  await new Promise(resolve=>{function frame(){frames.push({h:el.getBoundingClientRect().height,w:el.getBoundingClientRect().width,open:el.open,images:el.querySelectorAll('img').length});const elapsed=performance.now()-start;const active=el.getAnimations().some(animation=>animation.playState==='running');if(elapsed<640||(active&&elapsed<1400))requestAnimationFrame(frame);else resolve();}requestAnimationFrame(frame);});
  return frames;
 });
 const opening=await sample();
 expect(opening.at(-1).h).toBeGreaterThan(opening[0].h+20);
 expect(opening.filter(f=>f.h>opening[0].h+2&&f.h<opening.at(-1).h-2).length).toBeGreaterThan(2);
 await page.getByRole('button',{name:'Full',exact:true}).click();
 const closing=await sample();
 expect(closing[0].open).toBe(true);
 expect(closing[0].images).toBeGreaterThan(0);
 expect(closing.at(-1).open).toBe(false);
 expect(Math.abs(initialWidth-closing.at(-1).w)).toBeLessThan(1);
 if(width>1023) expect(closing.filter(f=>!f.open&&f.w>initialWidth+2&&f.w<closing[0].w-2).length).toBeGreaterThan(2);
 await expect(news).toHaveAttribute('data-updates-view','compact');
 expect(closing.filter(f=>f.h>closing.at(-1).h+2&&f.h<closing[0].h-2).length).toBeGreaterThan(2);
 await expect(news.locator('img')).toHaveCount(0);
 await news.locator(':scope > summary').click();
 await expect.poll(()=>news.evaluate(el=>el.getAnimations().length)).toBe(0);
 await page.getByRole('button',{name:'Full',exact:true}).click();
 await news.evaluate(async el=>{el.querySelector(':scope > summary').click();await new Promise(r=>setTimeout(r,80));el.querySelector(':scope > summary').click();});
 await expect.poll(()=>news.evaluate(el=>el.getAnimations().length)).toBe(0);
 await expect(news).toHaveAttribute('open','');
 await expect(news).toHaveAttribute('data-updates-view','detailed');
 await expect(news.locator('img')).toHaveCount(5);
 await page.getByRole('button',{name:'Collapse homepage sections',exact:true}).click();
 await expect(news).not.toHaveAttribute('open','');
 await expect(news).toHaveAttribute('data-updates-view','compact');
 await expect.poll(async()=>Math.abs((await news.boundingBox()).width-initialWidth)).toBeLessThan(1);
});

for (const width of [1440, 390]) {
  test(`project previews reserve space and avoid full-size requests at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const suffix of ['', '_zh']) {
      await page.goto(`${basePath}/wiki/Projects${suffix}/`);
      const previews = page.locator('.project-heading img');
      await expect(previews.first()).toBeVisible();
      for (const img of await previews.all()) {
        await img.scrollIntoViewIfNeeded();
        const size = await img.evaluate(async el => {
          await el.decode();
          return new URL(el.currentSrc).searchParams.get('w');
        });
        expect(['160', '320']).toContain(size);
        await expect(img).toHaveAttribute('loading', 'lazy');
      }
      const oversized = await page.evaluate(() => performance.getEntriesByType('resource').filter(entry => {
        const url = new URL(entry.name);
        if (url.pathname.includes('/topics/')) return true;
        const source = url.searchParams.get('url');
        return source?.includes('/topics/') && !['160', '320'].includes(url.searchParams.get('w'));
      }).map(entry => entry.name));
      expect(oversized).toEqual([]);
    }
  });

  test(`research topic images load in both languages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ['AI_and_Networks', 'Machine_Unlearning', 'Synthetic_Data_and_Model_Collapse', 'Data_Centric_Machine_Learning', 'Trustworthy_AI']) {
      for (const suffix of ['', '_zh']) {
        await page.goto(`${basePath}/wiki/${slug}${suffix}/`);
        const figure = page.locator('.entry-figure-topic');
        const img = figure.locator(`img[src^="${basePath}/topics/"]`);
        await expect(img).toBeVisible();
        const preview = await img.evaluate(async el => {
          await el.decode();
          return { size: new URL(el.currentSrc).searchParams.get('w'), width: el.naturalWidth,
            height: el.naturalHeight, display: el.clientWidth, original: el.src };
        });
        expect(['300', '600']).toContain(preview.size);
        expect(preview.width).toBe(preview.height);
        expect(preview.width).toBeGreaterThanOrEqual(preview.display - 1);
        await expect(img).toHaveCSS('object-fit', 'contain');
        await expect(img).toHaveCSS('padding', '0px');
        const box = await img.boundingBox();
        expect(Math.abs(box.width - box.height)).toBeLessThan(1);
        const caption = figure.locator('figcaption');
        await expect(caption).toBeVisible();
        await expect(caption).toHaveCSS('text-wrap', 'balance');
        await figure.locator('button').click();
        const dialog = page.locator('dialog[data-paper-image-dialog]');
        await expect(dialog).toBeVisible();
        await expect.poll(() => dialog.locator('img').first().evaluate(el =>
          [el.currentSrc, el.naturalWidth, el.naturalHeight])).toEqual([preview.original, 1000, 1000]);
        await dialog.getByRole('button', { name: suffix ? '关闭' : 'Close', exact: true }).click();
        await expect(dialog).toHaveCount(0);
        await expect(figure.locator('button')).toBeFocused();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      }
    }
  });
}

for (const width of [320, 390, 1440]) {
  test(`paper figures and source posters remain readable at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const slug of ['DynFrs', 'Decentralized_Free_Support_Wasserstein_Barycenter_zh']) {
      await page.goto(`${basePath}/wiki/${slug}/`);
      const gallery = page.locator('.entry-figure-paper');
      const thumbs = gallery.locator('.entry-thumbnails button');
      const visual = gallery.locator('.entry-visual');
      await expect(thumbs).toHaveCount(4);
      await expect(thumbs.first()).toHaveAttribute('aria-pressed', 'true');
      await expect(page.locator('.wiki-sidebar-desktop a[href*="/wiki/"]:visible')).toHaveCount(width > 960 ? 11 : 4);
      await expect(page.locator('.entry-resources a[href*="openreview.net"]')).toBeVisible();
      await expect(visual.locator('img')).toHaveAttribute('srcset', /-720\.webp 720w/);
      await expect(visual.locator('img')).toHaveCSS('object-fit', 'contain');
      await thumbs.last().click();
      await expect(thumbs.last()).toHaveAttribute('aria-pressed', 'true');
      await expect(gallery.locator('figcaption')).toContainText('4 / 4');
      await visual.click();
      const dialog = page.locator('dialog[data-paper-image-dialog]');
      await expect(dialog).toBeVisible();
      if (slug === 'DynFrs') await expect(dialog.locator('img')).toHaveAttribute('src', /\/poster\.webp$/);
      await expect.poll(() => dialog.locator('img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0);
      const chinese = slug.endsWith('_zh');
      await dialog.getByRole('button', { name: chinese ? '原图尺寸' : 'Original size' }).click();
      await expect(dialog.getByRole('button', { name: chinese ? '适应窗口' : 'Fit to window' })).toBeVisible();
      await expect(dialog.locator('[data-zoom] button')).toHaveAttribute('aria-pressed', 'true');
      await expect.poll(() => dialog.locator('img').evaluate(img => img.clientWidth === img.naturalWidth)).toBe(true);
      await page.keyboard.press('Escape');
      await expect(dialog).toHaveCount(0);
      await expect(visual).toBeFocused();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
    }
  });
}

for (const width of [1440, 320]) {
  test(`inline resource links align with prose and wrap long citations at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const slug of ['EviCon', 'Wasserstein_Geometry', 'Projects']) {
      for (const suffix of ['', '_zh']) {
        await page.goto(`${basePath}/wiki/${slug}${suffix}/`);
        const link = page.locator('.wiki-body p a.publication-resource-link').first();
        await expect(link).toBeVisible();
        const layout = await link.evaluate(async a => {
          await document.fonts.ready;
          const range = document.createRange();
          const boxes = node => {
            range.selectNodeContents(node);
            return [...range.getClientRects()].filter(r => r.width > 0);
          };
          // Compare text fragments, since a link box also includes its icon and any wrapped lines.
          const label = boxes(a.lastChild);
          const icon = a.querySelector('svg').getBoundingClientRect();
          const center = r => (r.top + r.bottom) / 2;
          const following = a.nextSibling;
          const adjacent = following ? boxes(following)[0] : boxes(a.previousSibling).at(-1);
          const edge = following ? label.at(-1) : label[0];
          // A short project link can move as a unit to the next line.
          const lineBreak = !following && edge.top >= adjacent.bottom;
          const step = lineBreak ? parseFloat(getComputedStyle(a.parentElement).lineHeight) : 0;
          return {
            textOffset: Math.abs(edge.top - adjacent.top - step),
            iconOffset: Math.abs(center(icon) - center(label[0])),
            wrapped: label.at(-1).top >= label[0].bottom,
            overflow: a.parentElement.scrollWidth - a.parentElement.clientWidth,
          };
        });
        expect(layout.textOffset, slug + suffix).toBeLessThanOrEqual(1);
        expect(layout.iconOffset, slug + suffix).toBeLessThanOrEqual(1.5);
        expect(layout.overflow, slug + suffix).toBeLessThanOrEqual(1);
        if (width === 320) expect(layout.wrapped, slug + suffix).toBe(slug === 'Wasserstein_Geometry');
      }
    }
  });
}

test('inline arrows, punctuation and reference numbers stay with the preceding text', async ({ page }) => {
  for (const [slug, width] of [
    ['Distributed_Learning', 960], ['Certified_Data_Removal', 540],
    ['AI_and_Networks_zh', 390], ['Qiao_Xinbao_zh', 390],
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(`${basePath}/wiki/${slug}/`);
    const notes = page.locator('section[data-footnotes]');
    await expect(notes).toBeVisible();
    const detached = await page.locator('.wiki-body').evaluate(async body => {
      await document.fonts.ready;
      const glyph = (node, index) => {
        const range = document.createRange();
        range.setStart(node, index);
        range.setEnd(node, index + 1);
        return range.getBoundingClientRect();
      };
      const issues = [];
      for (const link of body.querySelectorAll('p a.external:not(.publication-resource-link, .wiki-link-pdf)')) {
        const label = link.lastChild;
        if (label?.nodeType !== Node.TEXT_NODE) continue;
        const last = glyph(label, label.length - 1);
        const end = [...link.getClientRects()].at(-1);
        if (end.top >= last.bottom || end.right < last.right + 9) issues.push(link.textContent);
        const next = link.nextSibling;
        if (next?.nodeType === Node.TEXT_NODE && /^[.,;:，。；：、]/u.test(next.textContent) &&
            glyph(next, 0).top >= last.bottom) issues.push(next.textContent);
      }
      for (const marker of body.querySelectorAll('sup:has(> a[data-footnote-ref]), a[data-footnote-backref]')) {
        const prev = marker.previousSibling;
        if (prev?.nodeType !== Node.TEXT_NODE) continue;
        const end = prev.textContent.trimEnd().length;
        if (end && marker.getBoundingClientRect().top >= glyph(prev, end - 1).bottom) issues.push(marker.outerHTML);
      }
      return issues;
    });
    expect(detached, slug).toEqual([]);
  }
});

for (const width of [320, 390, 721, 768, 820, 960]) {
  test(`mobile and tablet navigation clears the article and sticky contents at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 840 });
    for (const slug of ['DynFrs', 'Trustworthy_AI_zh']) {
      await page.goto(`${basePath}/wiki/${slug}/`);
      const toggle = page.locator('.wiki-sidebar-desktop');
      await expect(toggle).toBeInViewport();
      await expect(toggle.locator('a:visible')).toHaveCount(5);
      expect(await toggle.locator('a:visible').evaluateAll(items => items.every(a => a.offsetHeight >= 44))).toBeTruthy();
      for (const section of ['.wiki-body > p', '.wiki-article-contents']) {
        await page.locator(section).first().evaluate(el => el.scrollIntoView({ block: 'start', behavior: 'instant' }));
        await expect(toggle).not.toBeInViewport();
      }
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await expect(toggle).toBeInViewport();
    }
  });
}

test('the Chinese byline renders the linked author in bold without Markdown punctuation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const slug of [
    'Decentralized_Free_Support_Wasserstein_Barycenter_zh',
    'DynFrs_zh',
    'EviCon_zh',
    'Illusory_Pattern_Perception_Drives_Spurious_Inference_in_Large_Language_Models_zh',
    'Hessian_Free_Online_Certified_Unlearning_zh',
    'Soft_Weighted_Machine_Unlearning_zh',
    'When_Sample_Selection_Bias_Precipitates_Model_Collapse_zh'
  ]) {
    await page.goto(`${basePath}/wiki/${slug}/`);
    const byline = page.locator('.paper-byline');
    await expect(byline).toHaveCount(1);
    await expect(page.locator('.wiki-infobox th').filter({ hasText: /^(职业|作者)$/ })).toHaveCount(0);
    await expect(byline.locator('.publication-author')).not.toHaveCount(0);
    await expect(byline.locator('strong a')).toHaveAttribute('href', /\/wiki\/Qiao_Xinbao_zh\/$/);
    await expect(byline.locator('strong a')).toHaveText('乔鑫宝');
    await expect(byline).not.toContainText('**');
  }
});
