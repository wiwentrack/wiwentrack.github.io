/* Снимает лист миниатюр каталога: node _build/works/tiles.js ФАЙЛ.png  (дальше сжать в img/tiles.webp). Нужен Playwright. */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1000, height: 760 } });
  await p.goto('file://' + path.join(__dirname, 'tiles.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(500);
  await p.locator('#sheet').screenshot({ path: process.argv[2] });
  await b.close();
})();
