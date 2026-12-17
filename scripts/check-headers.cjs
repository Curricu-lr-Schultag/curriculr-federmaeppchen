// Run with @playwright/test available and a local HTTP server serving site/.
const { chromium, expect } = require('@playwright/test');
const { join } = require('node:path');
const { existsSync } = require('node:fs');

const baseURL = process.argv[2] || 'http://127.0.0.1:8080/';
const folder = process.argv[3];
const files = ['index', 'hilfe', 'datenschutz', 'sitzplan', 'klausuruhr'];

async function check(browser, colorScheme) {
  const page = await browser.newPage({ baseURL, colorScheme, hasTouch: true });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  for (const file of files) {
    await page.goto(file + '.html');
    const header = page.locator('header.family-header');
    const actions = header.locator('a,button');
    const mode = colorScheme === 'light' ? 'Dunkel' : 'Hell';
    const labels = [mode];
    if (file !== 'index') labels.unshift('Übersicht');
    if (file !== 'hilfe') labels.push('Hilfe');
    await expect(actions).toHaveText(labels);
    await expect(header.locator('select')).toHaveCount(0);
    for (const width of [1280, 768, 480, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const geometry = await header.evaluate(el => {
        const rect = el.getBoundingClientRect();
        const brand = el.querySelector('.brand').getBoundingClientRect();
        return {
          height: rect.height,
          fits: el.scrollWidth <= el.clientWidth,
          actions: [...el.querySelectorAll('a,button')].map(button => {
            const box = button.getBoundingClientRect();
            const icon = button.querySelector('svg').getBoundingClientRect();
            return [box.height, box.width >= 44, icon.width, icon.height,
              box.top >= brand.bottom || box.left >= brand.right,
              getComputedStyle(button).textDecorationLine];
          }),
        };
      });
      expect(geometry, file + ' ' + width).toEqual({
        height: width <= 450 ? 91 : 65,
        fits: true,
        actions: labels.map(() => [44, true, 18, 18, true, 'none']),
      });
      if (folder) await header.screenshot({path: join(folder, file + '-' + width + '-' + colorScheme + '.png')});
    }
    const toggle = header.getByRole('button', { name: mode, exact: true });
    await toggle.focus();
    await page.keyboard.press('Enter');
    const other = header.getByRole('button', { name: mode === 'Hell' ? 'Dunkel' : 'Hell', exact: true });
    await expect(other).toBeVisible();
    await other.tap();
    await expect(toggle).toBeVisible();
  }
  expect(errors).toEqual([]);
  await page.context().close();
}

(async () => {
  const browser = await chromium.launch({
    executablePath: existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined,
  });
  try {
    await check(browser, 'light');
    await check(browser, 'dark');
    console.log('5 Kopfzeilen, 5 Breiten, 2 Farbmodi, Tastatur und Touch geprüft.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
