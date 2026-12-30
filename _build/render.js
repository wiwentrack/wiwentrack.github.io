/* Снимает запасную картинку 3D-подиума (её видно, пока 3D не загрузилось или если его нет).
   Нужны Playwright с Chromium и Pillow. Запуск из корня проекта: node _build/render.js */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), tmp = path.join(os.tmpdir(), 'showroom.png');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('file://' + path.join(ROOT, 'index.html'));
  await p.locator('#showroom').scrollIntoViewIfNeeded();
  await p.waitForSelector('.showroom__stage.is-3d'); await p.waitForTimeout(1500);
  await p.addStyleTag({ content: '.header,.quick{visibility:hidden!important}' }).catch(() => {});
  await p.locator('.showroom__stage').screenshot({ path: tmp });
  await b.close();
  execFileSync(process.env.PYTHON || 'python3', ['-c', 'import sys; from PIL import Image; i = Image.open(sys.argv[1]).convert("RGB"); i.thumbnail((1200, 1200)); i.save(sys.argv[2], quality=80, method=6)', tmp, path.join(ROOT, 'img/showroom-poster.webp')]);
  console.log('img/showroom-poster.webp готов');
})();
