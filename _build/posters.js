/* Снимает со сцены первого экрана неподвижные картинки: заставку (компьютер, планшет, высокий и низкий телефон) и фон внутренних страниц.
   Нужны Playwright с Chromium и Pillow. Запуск из корня: node _build/posters.js   (PYTHON=путь — если pillow в другом окружении) */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', webp: 'image/webp', svg: 'image/svg+xml', png: 'image/png', woff2: 'font/woff2' };
// Заставка снимается с настоящей страницы: рамка логотипа встаёт между заголовком, карточкой и кнопками, как у посетителя.
// имя, окно, увеличение, качество, только поток карточек (фон внутренних страниц: без логотипа, рамки и светлой карточки)
const SHOTS = [['hero-poster', 1440, 860, 1.12, 80], ['hero-poster-l', 1024, 768, 1.4, 78], ['hero-poster-t', 768, 1024, 1.4, 78], ['hero-poster-m', 390, 844, 2, 78], ['hero-poster-s', 390, 700, 2, 78], ['flow', 1600, 800, 1, 74, true]];
const HIDE = '.header, .lab, .fab, .totop, .dock, .bar, .story__frame::after, .story__pin::after { visibility: hidden !important; } .scene { opacity: 1 !important; }';

(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  await Promise.all(SHOTS.map(async ([name, w, h, k, q, bare]) => {
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: k, bypassCSP: true });
    await p.route('http://site.local/**', (r) => {
      const u = new URL(r.request().url()).pathname, f = path.join(ROOT, u === '/' ? 'index.html' : u);
      if (u === '/js/main.js') return r.fulfill({ body: '', contentType: TYPES.js }); // сцену запускаем сами
      return fs.existsSync(f) ? r.fulfill({ body: fs.readFileSync(f), contentType: TYPES[f.split('.').pop()] }) : r.fulfill({ status: 404 });
    });
    await p.goto('http://site.local/'); await p.evaluate(() => document.fonts.ready); await p.addStyleTag({ content: HIDE });
    await p.addScriptTag({ url: '/js/hero3d.js' });
    await p.waitForSelector('.scene.is-3d', { timeout: 60000 });
    await p.waitForTimeout(1500); // догружаются картинки на карточках
    await p.evaluate((bare) => {
      const s = document.querySelector('.scene').hero; s.dead = true; s.level = 0;
      s.play.dead = true; s.rewind(); s.resize(); s.move(0); // возвращаем первый кадр
      if (bare) { s.mark.visible = false; s.hud.visible = false; s.bodies.filter((o) => o.work)[0].mesh.visible = false; }
      s.render();
    }, bare);
    const png = path.join(os.tmpdir(), name + '.png');
    await p.waitForTimeout(300); await p.locator('.scene').screenshot({ path: png }); await p.close();
    execFileSync(process.env.PYTHON || 'python3', ['-c', 'import sys; from PIL import Image; i = Image.open(sys.argv[1]).convert("RGB"); i.save(sys.argv[2], quality=int(sys.argv[3]), method=6); print(sys.argv[2].split("/")[-1], i.size)', png, path.join(ROOT, 'img', name + '.webp'), String(q)], { stdio: 'inherit' });
  }));
  await b.close();
})();
