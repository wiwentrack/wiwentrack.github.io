/* Снимает со сцены первого экрана неподвижные картинки: заставку (компьютер, телефон) и фон внутренних страниц.
   Нужны Playwright с Chromium и Pillow. Запуск из корня: node _build/posters.js   (PYTHON=путь — если pillow в другом окружении) */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), TYPES = { js: 'text/javascript', webp: 'image/webp', woff2: 'font/woff2' };
const FONT = (s, r) => `@font-face{font-family:Manrope;font-weight:200 800;src:url(/fonts/manrope-${s}-wght-normal.woff2);unicode-range:${r}}`;
const PAGE = `<!DOCTYPE html><meta charset="utf-8"><style>${FONT('cyrillic', 'U+0400-045F')}${FONT('latin', 'U+0000-00FF,U+2000-206F')}body{margin:0;font:600 20px Manrope}#h{position:fixed;inset:0}#h canvas{width:100%;height:100%;display:block}</style><div id="h" data-hero3d data-img="/img/"></div>Шрифт 012 ABC`;
// имя, ширина, высота, увеличение, качество, только поток карточек (без логотипа и направляющих)
const SHOTS = [['hero-poster', 1600, 956, 1, 80], ['hero-poster-m', 390, 709, 2, 78], ['flow', 1600, 800, 1, 74, true]];

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  await Promise.all(SHOTS.map(async ([name, w, h, k, q, bare]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k });
    await p.route('http://site.local/**', (r) => {
      const u = new URL(r.request().url()).pathname, f = path.join(ROOT, u);
      if (u === '/') return r.fulfill({ body: PAGE, contentType: 'text/html; charset=utf-8' });
      return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[f.split('.').pop()] }) : r.fulfill({ status: 404 });
    });
    await p.goto('http://site.local/'); await p.evaluate(() => document.fonts.ready);
    await p.addScriptTag({ url: '/js/hero3d.js' });
    await p.waitForSelector('#h.is-3d', { timeout: 60000 });
    await p.waitForTimeout(1500); // догружаются картинки на карточках
    await p.evaluate((bare) => {
      const s = document.querySelector('#h').hero; s.dead = true; s.bokeh.enabled = true; s.level = 0; s.resize();
      s.time = 0; s.bodies.forEach((o) => { o.z = o.z0; o.a = o.a0; }); // возвращаем первый кадр
      if (bare) { s.mark.visible = false; s.hudRoot.visible = false; }
      s.move(0); s.render();
    }, bare);
    const png = path.join(os.tmpdir(), name + '.png');
    await p.waitForTimeout(300); await p.screenshot({ path: png }); await p.close();
    execFileSync(process.env.PYTHON || 'python3', ['-c', 'import sys; from PIL import Image; Image.open(sys.argv[1]).convert("RGB").save(sys.argv[2], quality=int(sys.argv[3]), method=6)', png, path.join(ROOT, 'img', name + '.webp'), String(q)]);
    console.log(name, Math.round(fs.statSync(path.join(ROOT, 'img', name + '.webp')).size / 1024), 'КБ');
  }));
  await b.close();
})();
