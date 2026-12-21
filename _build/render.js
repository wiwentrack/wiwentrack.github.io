/* Снимает запасные картинки с 3D-сцен и превью для соцсетей.
   Нужен Playwright с Chromium. Запуск из корня проекта: node _build/render.js */
const { chromium } = require('playwright');
const path = require('path');
const ROOT = path.resolve(__dirname, '..');
const url = (f) => 'file://' + path.join(ROOT, f);
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const hide = '.header,.fab,.totop{visibility:hidden!important}';
  // 2) 3D-витрина
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto(url('index.html')); await p.addStyleTag({ content: hide });
  await p.locator('#showroom').scrollIntoViewIfNeeded(); await p.waitForTimeout(3500);
  await p.locator('.showroom__stage').screenshot({ path: path.join(ROOT, 'img/showroom-poster.png'), omitBackground: true });
  // 3) превью для соцсетей
  p = await b.newPage({ viewport: { width: 1200, height: 630 } });
  await p.goto(url('_build/og.html')); await p.waitForTimeout(800);
  await p.screenshot({ path: path.join(ROOT, 'img/og-image.jpg'), type: 'jpeg', quality: 88 });
  await b.close();
  console.log('posters + og-image rendered');
})();
