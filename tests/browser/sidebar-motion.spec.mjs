import { test, expect } from '@playwright/test';

async function aligned(page) {
  await expect.poll(() => page.locator('.wiki-sidebar-desktop').evaluate(root => {
    const marker = root.querySelector('.wiki-sidebar-current-marker').getBoundingClientRect();
    const link = root.querySelector('a[aria-current="page"]').getBoundingClientRect();
    return Math.max(Math.abs(marker.top - link.top), Math.abs(marker.height - link.height));
  })).toBeLessThan(1);
}

test('sidebar marker moves through intermediate positions and aligns after back navigation', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/wiki/Xinbao_Qiao/', { waitUntil: 'networkidle' });
  await aligned(page);
  const frames = await page.locator('.wiki-sidebar-desktop').evaluate(root => {
    const marker = root.querySelector('.wiki-sidebar-current-marker');
    const before = marker.getBoundingClientRect().top;
    const link = root.querySelector('a[href*="Publications"]');
    const target = link.getBoundingClientRect().top;
    link.click();
    // View transitions can skip animation frames while the next article renders.
    // Sample the real CSS transition at fixed times, then let navigation finish.
    const motion = marker.getAnimations().find(item => item.transitionProperty === 'transform');
    if (!motion) throw new Error('Missing sidebar marker transition');
    const duration = motion.effect.getComputedTiming().duration;
    const values = [0.08, 0.16, 0.24, 0.32].map(fraction => {
      motion.currentTime = duration * fraction;
      return marker.getBoundingClientRect().top;
    });
    return { before, target, values };
  });
  expect(new Set(frames.values).size).toBe(4);
  expect(frames.values.filter(y => y > Math.min(frames.before, frames.target) + 2 && y < Math.max(frames.before, frames.target) - 2).length).toBeGreaterThan(2);
  await expect(page).toHaveURL(/Publications/);
  await aligned(page);
  await page.goBack();
  await aligned(page);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.wiki-sidebar-desktop a[href*="Research"]').click();
  await aligned(page);
  expect(await page.locator('.wiki-sidebar-current-marker').first().evaluate(el => getComputedStyle(el).transitionDuration)).toBe('0s');
});
