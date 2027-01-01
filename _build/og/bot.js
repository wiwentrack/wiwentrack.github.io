// node bot.js — картинки бота: img/bot/*.jpg и карточка с QR-кодом img/bot/qr-card.png (нужен Playwright). Цен на них нет.
const { chromium } = require('playwright'), path = require('path'), R = path.join(__dirname, '../..');
const ART = [['banner', 'logo', 'Заказ прямо в Telegram'], ['logo', 'logo', 'Логотип'], ['site', 'site', 'Сайт'], ['cards', 'cards', 'Карточки товаров'], ['avatar', 'avatar', 'Аватарка'], ['montage', 'montage', 'Монтаж и продюсирование'], ['profile', 'logo', '']];
(async () => {
  const b = await chromium.launch({ args: ['--no-proxy-server', '--allow-file-access-from-files'] }), p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'bot.html'));
  for (const [name, ex, title] of ART) {
    const ava = name === 'profile'; await p.setViewportSize(ava ? { width: 640, height: 640 } : { width: 1280, height: 720 });
    await p.evaluate(async ([ex, title, ava]) => { const i = document.getElementById('ex'), h = document.querySelector('h1'); document.body.classList.toggle('ava', ava); i.src = `../../img/ex-${ex}.webp`; await i.decode(); h.textContent = title; let s = 84; h.style.fontSize = s + 'px'; while (h.scrollWidth > 560 && s > 40) h.style.fontSize = --s + 'px'; await document.fonts.ready; }, [ex, title, ava]);
    await p.waitForTimeout(150); await p.screenshot({ path: path.join(R, `img/bot/${name}.jpg`), type: 'jpeg', quality: 86 });
  }
  await p.setViewportSize({ width: 1080, height: 1350 }); await p.goto('file://' + path.join(__dirname, 'bot-qr.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(R, 'img/bot/qr-card.png') }); await b.close();
})();
