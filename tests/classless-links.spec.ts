import { expect, test } from '@playwright/test';

// In the classless build every plain <a> is styled as a link. A link used as
// another component has to take that component's colour, not the link's.
const COMPONENTS = ['btn', 'btn btn-secondary', 'btn btn-ghost', 'icon-btn', 'badge', 'tab', 'menu-item', 'row'];

const textColor = (element: Element) => getComputedStyle(element).color;

test('a link used as a component has the component\'s text colour', async ({ page }) => {
  await page.goto('/index.html');
  await page.setContent(`<!doctype html><html><head><link rel="stylesheet" href="/classless.css"><style>* { transition: none !important }</style></head><body>
    <p><a id="plain" href="#">Plain</a></p>
    ${COMPONENTS.map((name) => `<p><a class="${name}" href="#">Link</a> <span class="${name}">Not a link</span></p>`).join('')}
  </body></html>`);
  const linkColor = await page.locator('#plain').evaluate(textColor);
  for (const name of COMPONENTS) {
    const color = await page.locator(`a[class="${name}"]`).evaluate(textColor);
    expect(color, name).toBe(await page.locator(`span[class="${name}"]`).evaluate(textColor));
    expect(color, name).not.toBe(linkColor);
  }
});
