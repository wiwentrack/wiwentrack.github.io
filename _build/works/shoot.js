/* Снимает в PNG карточки товара из works.html. Нужен Playwright с Chromium.
   Запуск: node _build/works/shoot.js ПАПКА_ДЛЯ_КАРТИНОК */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const out = process.argv[2] || __dirname;
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
  await p.goto('file://' + path.join(__dirname, 'works.html'));
  await p.evaluate(() => document.fonts.ready);
  await p.waitForTimeout(400);
  for (const e of await p.$$('.a[id^=card]')) await e.screenshot({ path: path.join(out, 'work-' + (await e.getAttribute('id')) + '.png') });
  await b.close();
})();
