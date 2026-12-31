// node shot.js — картинка для соцсетей img/og-image.jpg (нужен Playwright)
const { chromium } = require('playwright'), path = require('path'), R = path.join(__dirname, '../..');
(async () => {
  const b = await chromium.launch({ args: ['--no-proxy-server', '--allow-file-access-from-files'] });
  const p = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p.goto('file://' + path.join(__dirname, 'og.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(R, 'img/og-image.jpg'), type: 'jpeg', quality: 88 }); await b.close();
})();
