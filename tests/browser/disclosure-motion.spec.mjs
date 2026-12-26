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
  test(`research topic images load in both languages at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const slug of ['AI_and_Networks', 'Machine_Unlearning', 'Synthetic_Data_and_Model_Collapse', 'Data_Centric_Machine_Learning']) {
      for (const suffix of ['', '_zh']) {
        await page.goto(`${basePath}/wiki/${slug}${suffix}/`);
        const facts = page.locator('.wiki-article-facts');
        if (width <= 1100) await facts.locator('summary').click();
        const img = facts.locator(`img[src^="${basePath}/topics/"]`);
        await expect(img).toBeVisible();
        await expect.poll(() => img.evaluate(el => [el.naturalWidth, el.naturalHeight])).toEqual([1000, 1000]);
        await expect(img).toHaveCSS('object-fit', 'contain');
        await expect(img).toHaveCSS('padding', '0px');
        const box = await img.boundingBox();
        expect(Math.abs(box.width - box.height)).toBeLessThan(1);
        const caption = facts.locator('.wiki-infobox-caption');
        await expect(caption).toBeVisible();
        await expect(caption).toHaveCSS('text-wrap', 'balance');
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      }
    }
  });
}
