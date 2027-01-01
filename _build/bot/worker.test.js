// node --test — проверка бота без настоящего Telegram: все запросы к нему подменены
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { createHmac } from 'node:crypto';
import worker, { parseOrder } from './worker.js';
const DATA = JSON.parse(readFileSync(new URL('../../app/data.json', import.meta.url))), TOKEN = '123456:' + 'x'.repeat(35), OWNER = 777, HOST = 'https://bot.test';
const SECRET = createHmac('sha256', TOKEN).update('wiwentrack webhook').digest('hex');
let calls = [], fail = () => false, hookUrl = '', n = 1;
globalThis.fetch = async (url, o) => {
  url = String(url); if (url.endsWith('/app/data.json')) return Response.json(DATA); if (url.endsWith('profile.jpg')) return new Response('jpg');
  const method = url.split('/').pop(), body = typeof o.body === 'string' ? JSON.parse(o.body) : o.body; assert.ok(url.startsWith(`https://api.telegram.org/bot${TOKEN}/`));
  calls.push({ method, body }); if (fail(method, body)) return Response.json({ ok: false, description: 'Bad Request: test' });
  if (method === 'setWebhook') hookUrl = body.url;
  return Response.json({ ok: true, result: { getMe: { id: 1, username: 'wiwentrack_bot' }, getWebhookInfo: { url: hookUrl }, getUserProfilePhotos: { total_count: 0 } }[method] || { message_id: 50 } });
};
const post = (up, { owner = OWNER, secret = SECRET, env = { BOT_TOKEN: TOKEN } } = {}) => { calls = []; return worker.fetch(new Request(`${HOST}/tg/${owner}`, { method: 'POST', body: JSON.stringify({ update_id: n++, ...up }), headers: { 'x-telegram-bot-api-secret-token': secret } }), env); };
const msg = (x, from = {}) => ({ message: { message_id: 5, chat: { id: from.id || 42, type: 'private' }, from: { id: 42, first_name: 'Иван', username: 'ivan_test', ...from }, ...x } });
const app = (x, from) => msg({ web_app_data: { data: typeof x === 'string' ? x : JSON.stringify(x) } }, from);
const to = id => calls.filter(c => c.body.chat_id === id);

test('чужой запрос без секрета не проходит', async () => {
  for (const secret of ['', 'x'.repeat(64), SECRET.slice(1)]) { assert.equal((await post(msg({ text: '/start' }), { secret })).status, 403); assert.equal(calls.length, 0); }
  assert.equal((await post(msg({ text: '/start' }), { env: {} })).status, 404);
  for (const [p, m] of [['/x', 'GET'], ['/tg/1', 'GET'], ['/tg/abc', 'POST'], ['/setup', 'POST']]) assert.equal((await worker.fetch(new Request(HOST + p, { method: m }), { BOT_TOKEN: TOKEN })).status, 404, p);
});
test('/start: меню, приложение, закреплённая поддержка', async () => {
  await post(msg({ text: '/start yt_site' })); const [a, b] = calls; assert.equal(a.method, 'sendPhoto');
  assert.ok(a.body.caption.length < 1024); assert.match(a.body.caption, /Сайт: от 2\u00a0000/); assert.match(a.body.caption, /уже отмечена/);
  const k = a.body.reply_markup.keyboard; assert.equal(k[0][0].web_app.url, 'https://wiwentrack.github.io/app/?kb=1&from=yt&s=site'); assert.equal(k.flat().length, 5);
  assert.match(b.body.text, /@wiwentrack/); assert.deepEqual(calls.slice(2).map(c => c.method), ['unpinAllChatMessages', 'pinChatMessage']);
});
test('странная метка в ссылке не попадает в адрес', async () => { await post(msg({ text: '/start <b>&x=1' })); assert.equal(calls[0].body.reply_markup.keyboard[0][0].web_app.url, 'https://wiwentrack.github.io/app/?kb=1'); });
test('все кнопки и команды отвечают', async () => {
  for (const text of ['/price', 'Услуги и цены', '/order', '/faq', 'Вопросы', '/help', 'Поддержка', 'просто текст', '/unknown']) { await post(msg({ text })); assert.equal(calls.length, 1, text); const b = calls[0].body; assert.ok((b.caption || '').length < 1024 && (b.text || '').length < 4096, text); }
  await post(msg({ sticker: {} })); assert.equal(calls.length, 1);
});
test('карточки услуг меняются на месте', async () => {
  for (const s of DATA.services) { await post({ callback_query: { id: 'q', from: { id: 42 }, data: 's:' + s.key, message: { message_id: 9, chat: { id: 42, type: 'private' }, photo: [{}] } } }); assert.deepEqual(calls.map(c => c.method), ['answerCallbackQuery', 'editMessageMedia']); const b = calls[1].body; assert.ok(b.media.caption.includes(s.name) && b.media.caption.length < 1024); assert.equal(b.reply_markup.inline_keyboard[0][0].web_app.url, `https://wiwentrack.github.io/app/?view=order&s=${s.key}`); }
});
test('заявка приходит владельцу и подтверждается клиенту', async () => {
  await post(app({ v: 1, s: ['logo', 'site'], t: 'Кофейня <b>"Дрифт"</b> & co', f: 'yt' }));
  const o = to(OWNER)[0].body; assert.match(o.text, /Итого: от 2\u00a0200/); assert.match(o.text, /&lt;b&gt;&quot;Дрифт&quot;&lt;\/b&gt; &amp; co/); assert.match(o.text, /Откуда: YouTube/); assert.equal(o.reply_markup.inline_keyboard[0][0].url, 'https://t.me/ivan_test');
  assert.match(to(42)[0].body.text, /у меня/);
});
test('нет имени пользователя: клиент получает кнопку с готовым текстом', async () => { await post(app({ s: ['logo'], t: '' }, { id: 43, username: undefined })); assert.match(to(OWNER)[0].body.text, /tg:\/\/user\?id=43/); assert.match(to(43)[0].body.reply_markup.inline_keyboard[0][0].url, /text=/); });
test('владелец не привязан или Telegram отказал: заявка не теряется', async () => {
  await post(app({ s: ['logo'], t: 'тест' }, { id: 44 }), { owner: 0 }); assert.equal(calls.length, 1); assert.match(decodeURIComponent(calls[0].body.reply_markup.inline_keyboard[0][0].url), /Логотип[^]*тест/);
  fail = (m, b) => b.chat_id === OWNER; await post(app({ s: ['logo'], t: '' }, { id: 45 })); fail = () => false; assert.match(to(45)[0].body.text, /Не получилось/);
});
test('мусор вместо заявки и поддельные услуги', async () => {
  for (const bad of ['', '{', 'null', '[]', '{"s":"logo"}', '{"s":[]}', '{"s":["__proto__","constructor"]}', '{"s":[{"key":"logo"}],"t":5}']) assert.equal(parseOrder(bad, DATA), null, bad);
  const o = parseOrder(JSON.stringify({ s: ['logo', 'logo', 'x'], t: 'a\u202eb\u0000' + 'я'.repeat(900), f: '<i>' }), DATA); assert.deepEqual(o.items.map(i => i.key), ['logo']); assert.ok(!/[\u202e\u0000]/.test(o.text)); assert.equal(o.from, '');
  await post(app('{', { id: 46 })); assert.equal(to(OWNER).length, 0);
});
test('больше пяти заявок за 10 минут не проходит', async () => { let got = 0; for (let i = 0; i < 9; i++) { await post(app({ s: ['logo'] }, { id: 99 })); got += to(OWNER).length; } assert.equal(got, 5); });
test('повтор того же сообщения не даёт вторую заявку', async () => { const up = { update_id: 900001, ...app({ s: ['logo'] }, { id: 50 }) }; await post(up); assert.equal(to(OWNER).length, 1); await post(up); assert.equal(calls.length, 0); });
test('владельцем становится только @wiwentrack и только один раз', async () => {
  await post(msg({ text: '/start' }, { username: 'wiwentrack_fake' }), { owner: 0 }); assert.ok(!calls.some(c => c.method === 'setWebhook'));
  await post(msg({ text: '/start' }, { id: OWNER, username: 'Wiwentrack' }), { owner: 0 }); assert.equal(calls.find(c => c.method === 'setWebhook').body.url, `${HOST}/tg/${OWNER}`);
  await post(msg({ text: '/start' }, { id: 5, username: 'wiwentrack' })); assert.ok(!calls.some(c => c.method === 'setWebhook'));
});
test('группы бот игнорирует', async () => { await post({ message: { message_id: 1, chat: { id: -5, type: 'group' }, from: { id: 1 }, text: '/start' } }); assert.equal(calls.length, 0); });
test('настройка сохраняет владельца, ставит секрет и не показывает ключ', async () => {
  const env = { BOT_TOKEN: TOKEN }; assert.match(await (await worker.fetch(new Request(HOST), {})).text(), /Нужен ключ/);
  assert.equal((await worker.fetch(new Request(HOST, { method: 'POST', headers: { origin: 'https://evil.test' } }), env)).status, 403);
  hookUrl = `${HOST}/tg/${OWNER}`; calls = []; const r = await worker.fetch(new Request(HOST, { method: 'POST' }), env), html = await r.text();
  const h = calls.find(c => c.method === 'setWebhook').body; assert.equal(h.url, `${HOST}/tg/${OWNER}`); assert.equal(h.secret_token, SECRET); assert.ok(h.secret_token.length <= 256);
  assert.match(html, /Бот настроен/); assert.ok(!html.includes(TOKEN) && !html.includes(String(OWNER))); assert.ok(calls.find(c => c.method === 'setMyProfilePhoto').body instanceof FormData);
  const s = calls.find(c => c.method === 'setMyShortDescription').body.short_description, d = calls.find(c => c.method === 'setMyDescription').body.description; assert.ok(s.length <= 120, s.length); assert.ok(d.length <= 512);
  calls = []; await worker.fetch(new Request(HOST, { method: 'POST' }), env); assert.equal(calls.length, 0);
});
