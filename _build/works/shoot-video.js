/* Снимает ролик покадрово из video.html и собирает MP4. Нужны Playwright с Chromium и ffmpeg.
   Запуск: node _build/works/shoot-video.js ВРЕМЕННАЯ_ПАПКА */
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');
const path = require('path');

(async () => {
  const tmp = process.argv[2], img = path.resolve(__dirname, '../../img');
  const b = await chromium.launch({ args: ['--allow-file-access-from-files'] });
  const probe = await b.newPage();
  await probe.goto('file://' + path.join(__dirname, 'video.html'));
  const N = Math.round((await probe.evaluate(() => window.DURATION)) * 24);
  await probe.close();
  // четыре страницы снимают свои кадры параллельно
  await Promise.all([0, 1, 2, 3].map(async (w) => {
    const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
    await p.goto('file://' + path.join(__dirname, 'video.html'));
    await p.evaluate(() => document.fonts.ready);
    for (let n = w; n < N; n += 4) {
      await p.evaluate((t) => window.seek(t), n / 24);
      await p.screenshot({ path: path.join(tmp, `v${String(n).padStart(4, '0')}.png`) });
    }
  }));
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '24', '-i', path.join(tmp, 'v%04d.png'),
    '-c:v', 'libx264', '-preset', 'veryslow', '-crf', '24', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(img, 'work-video.mp4')]);
  console.log('img/work-video.mp4, кадров:', N);
})();
