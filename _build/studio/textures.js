// node textures.js — снимает картинки для экспонатов в tex/
const { chromium } = require('playwright'), path = require('path');
(async () => { const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2100, height: 1200 } });
  await p.goto('file://' + path.join(__dirname, 'textures.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(400);
  for (const id of ['slate', 'stripes', 'stripes2', 'livery']) await p.locator('#' + id).screenshot({ path: path.join(__dirname, 'tex', id + '.png') });
  await b.close(); })();
