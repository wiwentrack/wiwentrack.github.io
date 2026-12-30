/* Снимает в PNG работы-примеры (works.html) и картинки кейсов (cases.html). Нужен Playwright с Chromium.
   Запуск: node _build/works/shoot.js ПАПКА_ДЛЯ_КАРТИНОК */
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const out = process.argv[2] || __dirname;
  const b = await chromium.launch();
  await Promise.all([['works', 'work-'], ['cases', '']].map(async ([page, prefix]) => {
    const p = await b.newPage({ viewport: { width: 1300, height: 900 } });
    await p.goto('file://' + path.join(__dirname, page + '.html'));
    await p.evaluate(() => document.fonts.ready);
    await p.waitForTimeout(400);
    for (const e of await p.$$('.a')) await e.screenshot({ path: path.join(out, prefix + (await e.getAttribute('id')) + '.png') });
  }));
  await b.close();
})();
