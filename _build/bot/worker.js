/* =========================================================
   WIWENTRACK — программа Telegram-бота для Cloudflare Workers.
   Цены и тексты бот берёт с сайта (app/data.json), поэтому после смены цен эту программу обновлять не нужно.
   Секрет один: BOT_TOKEN (ключ от @BotFather). В код его не вписывать: репозиторий открытый.
   Как запустить: README.md рядом.
   ========================================================= */
const SITE = 'https://wiwentrack.github.io';
const SUPPORT = 'wiwentrack'; // владелец и поддержка: только этот аккаунт может привязать к себе заявки
const CHAT = 'https://t.me/' + SUPPORT;
const SOURCES = { yt: 'YouTube', tg: 'Telegram-канал', site: 'сайт', tt: 'TikTok', ig: 'Instagram', vk: 'ВКонтакте', qr: 'QR-код' }; // t.me/бот?start=yt
const MENU = { open: 'Открыть приложение', price: 'Услуги и цены', works: 'Работы', faq: 'Вопросы', help: 'Поддержка' };
const COMMANDS = [['start', 'Главное меню'], ['price', 'Услуги и цены'], ['order', 'Оформить заказ'], ['faq', 'Частые вопросы'], ['help', 'Поддержка']];

/* ---------- мелочи ---------- */
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const rub = n => 'от ' + String(n).replace(/\B(?=(\d{3})+$)/g, '\u00a0') + '\u00a0₽';
const clean = (s, n) => Array.from(String(s ?? '').replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000b-\u001f\u007f-\u009f\u00ad\u061c\u200b\u200e\u200f\u2028-\u202e\u2060-\u206f\u3164\ufeff\ufff9-\ufffc]/g, ' ').replace(/\n{3,}/g, '\n\n')).slice(0, n).join('').trim();
const button = (text, rest) => ({ text, ...rest });
const inline = rows => ({ inline_keyboard: rows });

async function hmac(key, text) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(key), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return [...new Uint8Array(await crypto.subtle.sign('HMAC', k, new TextEncoder().encode(text)))].map(b => b.toString(16).padStart(2, '0')).join('');
}
function same(a, b) { // сравнение без подсказок по времени ответа
  if (a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0;
}
const tokenOf = env => { const t = String(env.BOT_TOKEN || '').trim(); return /^\d+:[\w-]{30,}$/.test(t) ? t : ''; };
const hookSecret = token => hmac(token, 'wiwentrack webhook'); // Telegram присылает его с каждым сообщением, чужой запрос его не знает

/* ---------- Telegram ---------- */
async function api(token, method, body) {
  const form = body instanceof FormData;
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, { method: 'POST', body: form ? body : JSON.stringify(body || {}), ...(form ? {} : { headers: { 'content-type': 'application/json' } }) });
    const d = await r.json(); if (!d.ok) console.warn(method, d.description); return d;
  } catch { console.warn(method, 'нет связи'); return { ok: false, description: 'нет связи с Telegram' }; } // текст ошибки не печатаем: в адресе есть ключ
}

let cache = null, cachedAt = 0;
async function data() { // цены с сайта, запоминаем на 5 минут
  if (cache && Date.now() - cachedAt < 3e5) return cache;
  try {
    const r = await fetch(SITE + '/app/data.json', { cf: { cacheTtl: 300 } }), d = await r.json();
    if (r.ok && Array.isArray(d.services) && d.services.length) { cache = d; cachedAt = Date.now(); }
  } catch { console.warn('сайт не ответил'); }
  return cache; // если сайт не отвечает, работает прошлая копия, а без неё бот ведёт в приложение и к человеку
}

/* ---------- кнопки ---------- */
function appUrl(q) { const u = new URL(SITE + '/app/'); for (const [k, v] of Object.entries(q)) if (v) u.searchParams.set(k, v); return u.href; }
// kb=1: приложение открыто кнопкой под полем ввода, только оттуда Telegram передаёт заявку боту
const keyboard = (from, pick) => ({ is_persistent: true, resize_keyboard: true, input_field_placeholder: 'Выберите в меню', keyboard: [
  [button(MENU.open, { web_app: { url: appUrl({ kb: '1', from, s: pick }) }, style: 'danger' })],
  [button(MENU.price), button(MENU.works, { web_app: { url: appUrl({ kb: '1', from, view: 'works' }) } })],
  [button(MENU.faq), button(MENU.help)],
] });
const write = text => button('Написать @' + SUPPORT, { url: CHAT + (text ? '?text=' + encodeURIComponent(text) : '') });
const order = (text, key) => button(text, { web_app: { url: appUrl({ view: 'order', s: key }) }, style: 'danger' });

/* ---------- что бот показывает ---------- */
function start(d, from, pick) {
  const s = d?.services.find(x => x.key === pick);
  const list = d ? '\n\n' + d.services.map(x => `• ${esc(x.short)}: ${x.from ? rub(x.from) : 'цену обсудим'}`).join('\n') : '';
  return { photo: d?.banner, text: `<b>Привет! Это бот Wiwentrack.</b>\nЛоготипы, сайты, карточки товаров, аватарки и монтаж, чтобы ваш бренд запомнили.${list}\n\n${s ? `Вы пришли за услугой «${esc(s.short)}», она уже отмечена в заказе. ` : ''}Нажмите «${MENU.open}» внизу: там всё показано в объёме, и там же оформляется заказ.`, markup: keyboard(from, s?.key) };
}
const help = d => ({ text: `<b>Поддержка: @${SUPPORT}</b>\nЛюбой вопрос о заказе, цене или правках пишите мне напрямую. ${esc(d?.reply || 'Отвечаю от 2 часов, время московское')}.`, markup: inline([[write()]]) });
function price(d) {
  if (!d) return { text: 'Цены сейчас не загрузились. Они есть в приложении, или спросите меня напрямую.', markup: inline([[order('Открыть приложение')], [write()]]) };
  const b = d.services.map(s => button(s.short, { callback_data: 's:' + s.key })), rows = [];
  for (let i = 0; i < b.length; i += 2) rows.push(b.slice(i, i + 2));
  return { photo: d.banner, text: '<b>Услуги и цены</b>\n\n' + d.services.map(s => `<b>${esc(s.name)}</b>\n${esc(s.price)}`).join('\n\n') + '\n\nНажмите на услугу, чтобы узнать подробности.', markup: inline([...rows, [order('Оформить заказ')]]) };
}
const service = s => ({ photo: s.photo, text: `<b>${esc(s.name)}</b>\n${esc(s.price)}\n\n${esc(s.text)}\n\nЧто написать в заявке: ${esc(s.brief)}.`, markup: inline([[order(s.order, s.key)], [button('← Все услуги', { callback_data: 'price' }), button('Спросить', { url: CHAT })]]) });
function faq(d) {
  if (!d) return help(d);
  return { text: '<b>Частые вопросы</b>\n\n' + d.faq.map(([q, a]) => `<b>${esc(q)}</b>\n${esc(a)}`).join('\n\n') + '\n\n<b>Как проходит заказ</b>\n' + d.steps.map(([t, x], i) => `${i + 1}. ${esc(t)}. ${esc(x)}`).join('\n'), markup: inline([[order('Оформить заказ')], [write()]]) };
}

async function send(token, chat, m) {
  const base = { chat_id: chat, parse_mode: 'HTML', reply_markup: m.markup };
  if (m.photo) { const r = await api(token, 'sendPhoto', { ...base, photo: m.photo, caption: m.text }); if (r.ok) return r; } // картинка не загрузилась: шлём то же текстом
  return api(token, 'sendMessage', { ...base, text: m.text, link_preview_options: { is_disabled: true } });
}
async function swap(token, msg, m) { // меню меняется на месте и не засоряет чат
  const at = { chat_id: msg.chat.id, message_id: msg.message_id, reply_markup: m.markup };
  const r = msg.photo && m.photo ? await api(token, 'editMessageMedia', { ...at, media: { type: 'photo', media: m.photo, caption: m.text, parse_mode: 'HTML' } }) : { ok: false };
  if (!r.ok && !/not modified/.test(r.description || '')) await send(token, msg.chat.id, m);
}

/* ---------- заявка из приложения ---------- */
const recent = new Map(); // сколько заявок прислал человек за 10 минут (память живёт, пока Cloudflare не перезапустит программу)
function tooMany(id) {
  const now = Date.now(), list = (recent.get(id) || []).filter(t => now - t < 6e5); list.push(now);
  if (recent.size > 5000) recent.clear(); recent.set(id, list.slice(-10)); return list.length > 5;
}
export function parseOrder(raw, d) { // данные пришли с телефона клиента: берём только знакомые услуги и чистый текст
  let x; try { x = JSON.parse(String(raw).slice(0, 4096)); } catch { return null; }
  if (!x || typeof x !== 'object' || !Array.isArray(x.s)) return null;
  const known = d?.services || ['logo', 'site', 'cards', 'avatar', 'montage'].map(key => ({ key, name: key, price: '', from: 0 }));
  const items = known.filter(s => x.s.includes(s.key)), text = clean(typeof x.t === 'string' ? x.t : '', 1000);
  return items.length || text.length > 2 ? { items, text, from: typeof x.f === 'string' && /^[a-z0-9-]{1,24}$/i.test(x.f) ? x.f : '' } : null;
}
async function takeOrder(token, msg, owner) {
  const d = await data(), o = parseOrder(msg.web_app_data.data, d), chat = msg.chat.id, u = msg.from;
  if (!o) return send(token, chat, { text: 'Заявка пришла пустой. Отметьте услугу в приложении или напишите мне напрямую.', markup: inline([[write()]]) });
  const sum = o.items.reduce((a, s) => a + s.from, 0), goods = o.items.map(s => `• ${s.name}${s.from ? ', ' + rub(s.from) : ''}`).join('\n') || '• Другое';
  const body = `${esc(goods)}${sum && o.items.length > 1 ? `\nИтого: ${rub(sum)}` : ''}${o.text ? `\n\n<b>Задача:</b> ${esc(o.text)}` : ''}`;
  const plain = `Здравствуйте! Заявка из бота Wiwentrack\n\nНужно:\n${goods}${o.text ? '\n\nЗадача: ' + o.text : ''}`;
  const failed = why => send(token, chat, { text: why, markup: inline([[write(plain)]]) });
  if (tooMany(u.id)) return failed('Вы уже отправили несколько заявок подряд. Чтобы ничего не потерялось, напишите мне напрямую: текст я подставил.');
  const now = new Date(Date.now() + 108e5), no = `${String(now.getUTCDate()).padStart(2, '0')}${String(now.getUTCMonth() + 1).padStart(2, '0')}-${String(crypto.getRandomValues(new Uint16Array(1))[0] % 1000).padStart(3, '0')}`;
  const name = clean([u.first_name, u.last_name].filter(Boolean).join(' '), 80).replace(/\n/g, ' ') || 'Клиент', nick = /^\w{4,32}$/.test(u.username || '') ? u.username : '';
  const card = { text: `<b>Новая заявка № ${no}</b>\n\n${body}\n\nКлиент: <a href="tg://user?id=${Number(u.id)}">${esc(name)}</a>${nick ? `, @${nick}` : ', без имени пользователя'}${o.from ? `\nОткуда: ${esc(SOURCES[o.from] || o.from)}` : ''}`, markup: nick ? inline([[button('Написать клиенту', { url: 'https://t.me/' + nick })]]) : undefined };
  const r = owner ? await send(token, owner, card) : { ok: false };
  if (!r.ok) return failed('Не получилось передать заявку автоматически. Нажмите кнопку: откроется чат со мной и готовым текстом.'); // клиент не потеряется, даже если бот не настроен
  return send(token, chat, { text: `<b>Заявка № ${no} у меня.</b>\n\n${body}\n\n${esc(d?.reply || 'Отвечаю от 2 часов, время московское')}. Напишу вам здесь, в Telegram: уточню задачу, назову срок и точную цену.${nick ? '' : '\n\nУ вас не задано имя пользователя, поэтому я могу не найти ваш чат. Напишите мне сами, пожалуйста: текст уже готов.'}`, markup: inline([[nick ? write() : write(plain)]]) });
}

/* ---------- разбор сообщений ---------- */
async function onUpdate(up, token, owner, origin) {
  if (up.callback_query) {
    const q = up.callback_query; await api(token, 'answerCallbackQuery', { callback_query_id: q.id });
    if (!q.message || q.message.chat.type !== 'private') return;
    const d = await data(), s = d?.services.find(x => 's:' + x.key === q.data);
    return swap(token, q.message, s ? service(s) : price(d));
  }
  const m = up.message; if (!m || m.chat.type !== 'private' || !m.from || m.from.is_bot && !m.pinned_message) return;
  const chat = m.chat.id;
  if (m.pinned_message) return api(token, 'deleteMessage', { chat_id: chat, message_id: m.message_id }); // убираем строку «бот закрепил сообщение»
  if (m.web_app_data) return takeOrder(token, m, owner);
  const text = String(m.text || '').trim(), cmd = (/^\/([a-z]+)(?:@\w+)?(?:\s+(.*))?$/i.exec(text) || []), d = await data();
  switch ((cmd[1] || '').toLowerCase() || text) {
    case 'start': {
      const parts = (cmd[2] || '').split('_'), pick = parts.find(p => d?.services.some(s => s.key === p)), from = parts.find(p => p !== pick && /^[a-z0-9-]{1,24}$/i.test(p));
      await send(token, chat, start(d, from, pick));
      const r = await send(token, chat, help(d)); // поддержка закреплена вверху чата
      if (r.ok) { await api(token, 'unpinAllChatMessages', { chat_id: chat }); await api(token, 'pinChatMessage', { chat_id: chat, message_id: r.result.message_id, disable_notification: true }); }
      if (!owner && String(m.from.username || '').toLowerCase() === SUPPORT) { // владелец пишет первый раз: запоминаем, куда слать заявки
        const ok = (await setHook(token, origin, m.from.id)).ok;
        await send(token, chat, { text: ok ? '<b>Вы владелец.</b> Новые заявки будут приходить в этот чат.' : 'Не получилось привязать заявки. Отправьте /start ещё раз через минуту.' });
      }
      return;
    }
    case 'price': case MENU.price: return send(token, chat, price(d));
    case 'order': return send(token, chat, { text: `Нажмите «${MENU.open}» внизу экрана, отметьте услуги и напишите пару слов о задаче.`, markup: keyboard() });
    case 'faq': case MENU.faq: return send(token, chat, faq(d));
    case 'help': case MENU.help: return send(token, chat, help(d));
    default: return send(token, chat, { text: `Я бот и такие сообщения не читаю. Задачу опишите в приложении, а вопрос задайте @${SUPPORT}.`, markup: inline([[order('Оформить заказ')], [write()]]) });
  }
}

/* ---------- настройка: адрес программы в браузере → «Настроить бота» ---------- */
async function setHook(token, origin, owner) { // номер владельца хранится в адресе вебхука: база данных не нужна
  return api(token, 'setWebhook', { url: `${origin}/tg/${Number(owner) || 0}`, secret_token: await hookSecret(token), allowed_updates: ['message', 'callback_query'], max_connections: 20 });
}
async function setup(token, origin) {
  const me = await api(token, 'getMe'); if (!me.ok) return { error: 'Telegram не принял ключ BOT_TOKEN. Скопируйте его у @BotFather ещё раз.' };
  const info = await api(token, 'getWebhookInfo'); if (!info.ok) return { error: 'Telegram не отвечает. Попробуйте через минуту.' };
  const owner = (/\/tg\/(\d+)$/.exec(info.result.url || '') || [])[1] || 0, steps = [];
  const step = async (name, method, body) => steps.push([name, (await (method === 'hook' ? setHook(token, origin, owner) : api(token, method, body))).ok]);
  await step('Связь с Telegram', 'hook');
  await step('Команды меню', 'setMyCommands', { commands: COMMANDS.map(([command, description]) => ({ command, description })) });
  await step('Кнопка «Меню»', 'setChatMenuButton', { menu_button: { type: 'commands' } });
  await step('Описание', 'setMyDescription', { description: `Логотипы, сайты, карточки товаров, аватарки и монтаж от Wiwentrack.\n\nЗдесь можно посмотреть услуги и цены, выбрать нужное и оформить заказ.\n\nПоддержка: @${SUPPORT}` });
  await step('Подпись в профиле', 'setMyShortDescription', { short_description: `Логотипы, сайты, карточки и монтаж. Заказ прямо здесь. Поддержка: @${SUPPORT}` });
  const photos = await api(token, 'getUserProfilePhotos', { user_id: me.result.id, limit: 1 });
  if (!(photos.ok && photos.result.total_count)) { // аватарку ставим, только если её ещё нет
    try {
      const pic = await fetch(SITE + '/img/bot/profile.jpg'), f = new FormData(); if (!pic.ok) throw 0;
      f.set('photo', JSON.stringify({ type: 'static', photo: 'attach://pic' })); f.set('pic', new Blob([await pic.arrayBuffer()], { type: 'image/jpeg' }), 'profile.jpg');
      await step('Аватарка', 'setMyProfilePhoto', f);
    } catch { steps.push(['Аватарка', false]); }
  }
  return { bot: me.result.username, owner: !!Number(owner), steps };
}

const page = body => new Response(`<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Бот Wiwentrack</title><style>body{margin:0 auto;max-width:460px;padding:40px 20px;background:#0b0b0d;color:#f3f3f2;font:17px/1.5 system-ui,sans-serif}h1{font-size:30px;line-height:1.1}button,.b{display:block;box-sizing:border-box;width:100%;padding:15px;border:0;border-radius:10px;background:#cc131a;color:#fff;font:600 17px system-ui,sans-serif;text-align:center;text-decoration:none;cursor:pointer}li{margin:6px 0}</style>${body}</html>`,
  { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'x-frame-options': 'DENY', 'referrer-policy': 'no-referrer', 'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'" } });

const seen = new Set(); let setAt = 0;
export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url), token = tokenOf(env), none = code => new Response(null, { status: code });
    const hook = /^\/tg\/(\d{1,20})$/.exec(url.pathname);
    if (hook) {
      if (req.method !== 'POST' || !token) return none(404);
      if (!same(req.headers.get('x-telegram-bot-api-secret-token') || '', await hookSecret(token))) return none(403);
      let up; try { up = await req.json(); } catch { return none(400); }
      if (seen.has(up.update_id)) return none(200); if (seen.size > 2000) seen.clear(); seen.add(up.update_id); // Telegram иногда повторяет сообщение
      const work = onUpdate(up, token, Number(env.OWNER_ID) || Number(hook[1]), url.origin).catch(e => console.error('ошибка', e?.message?.replaceAll(token, '***')));
      if (ctx?.waitUntil) ctx.waitUntil(work); else await work; // отвечаем сразу, чтобы Telegram не присылал то же ещё раз
      return none(200);
    }
    if (url.pathname !== '/') return none(404);
    if (req.method === 'GET') return page(token ? '<h1>Бот Wiwentrack</h1><p>Ключ на месте. Осталось нажать кнопку: она подключит меню, команды, описание и аватарку. Нажимать можно сколько угодно раз.</p><form method="post"><button>Настроить бота</button></form>' : '<h1>Нужен ключ бота</h1><p>Добавьте секрет <b>BOT_TOKEN</b> в настройках этой программы (Settings → Variables and Secrets) и обновите страницу. Ключ выдаёт @BotFather.</p>');
    if (req.method !== 'POST' || !token) return none(405);
    if ((req.headers.get('origin') || url.origin) !== url.origin) return none(403);
    if (Date.now() - setAt < 15000) return page('<h1>Подождите 15 секунд</h1><p>Настройка только что прошла. Обновите страницу чуть позже.</p>');
    setAt = Date.now(); const r = await setup(token, url.origin);
    if (r.error) return page(`<h1>Не получилось</h1><p>${esc(r.error)}</p>`);
    return page(`<h1>${r.steps.every(s => s[1]) ? 'Бот настроен' : 'Почти готово'}</h1><ul>${r.steps.map(([n, ok]) => `<li>${esc(n)}: ${ok ? 'готово' : 'не получилось, повторите через минуту'}</li>`).join('')}</ul><p>${r.owner ? 'Заявки уже привязаны к владельцу.' : `Последний шаг: откройте бота с аккаунта @${SUPPORT} и нажмите «Старт». Он запомнит, куда присылать заявки.`}</p><a class="b" href="https://t.me/${esc(r.bot)}">Открыть @${esc(r.bot)}</a>`);
  },
};
