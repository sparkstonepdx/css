import { test, expect } from '@playwright/test';

// The dock is the second row of .app-shell: a long page ends above it, the document never scrolls, and scrolling the
// page doesn't move the dock (build-docs DECISIONS 2026-11-29).
for (const sheet of ['index.css', 'classless.css']) {
  test(`app shell keeps the dock still and the page above it: ${sheet}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/index.html');
    const rows = Array.from({ length: 60 }, (_, i) => `<p>Row ${i + 1}</p>`).join('');
    await page.setContent(`<!doctype html><html><head><link rel="stylesheet" href="/${sheet}"></head><body>
      <div class="app-shell"><main class="app-scroll" id="page">${rows}<p id="last">The last row</p></main>
      <nav class="dock" id="dock"><button class="btn">Play</button></nav></div></body></html>`);
    await page.waitForLoadState('load');
    const before = await page.locator('#dock').boundingBox();
    await page.locator('#page').evaluate((el) => (el.scrollTop = el.scrollHeight));
    await page.mouse.wheel(0, 2000);
    const r = await page.evaluate(() => ({
      docScroll: document.scrollingElement!.scrollTop,
      last: document.getElementById('last')!.getBoundingClientRect().bottom,
      dockTop: document.getElementById('dock')!.getBoundingClientRect().top,
    }));
    const after = await page.locator('#dock').boundingBox();
    expect(r.docScroll).toBe(0);
    expect(after!.y).toBe(before!.y);
    expect(Math.abs(after!.y + after!.height - 844)).toBeLessThan(0.5);
    expect(r.last).toBeLessThanOrEqual(r.dockTop);
  });
}
