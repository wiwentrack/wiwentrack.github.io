# Бот Wiwentrack

Бот с приложением внутри: меню, услуги, заказ, поддержка @wiwentrack. Цены берёт с сайта сам.
Делается один раз, с телефона или компьютера. Ключ бота никому не показывать, в чаты и в репозиторий не вставлять.

## 1. Создать бота

1. Откройте в Telegram [@BotFather](https://t.me/BotFather) и отправьте `/newbot`.
2. Имя: `Wiwentrack`. Адрес: `wiwentrack_bot`.
3. BotFather пришлёт ключ вида `123456:ABC…`. Он понадобится в шаге 2.

Адрес занят? Возьмите другой и поменяйте `BOT_USER` в `_build/content.py`, потом запустите `python3 _build/qr.py`, `node _build/og/bot.js` и `python3 _build/build.py`.

## 2. Запустить программу бота

Она работает на Cloudflare, бесплатного тарифа хватает.

[![Запустить на Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/wiwentrack/wiwentrack.github.io/tree/main/_build/bot)

1. Нажмите кнопку, войдите в Cloudflare и подключите GitHub.
2. В поле `BOT_TOKEN` вставьте ключ из шага 1. Остальное не меняйте.
3. Нажмите Deploy и дождитесь адреса вида `https://wiwentrack-bot.….workers.dev`.

Поля `BOT_TOKEN` не было? Откройте программу в Cloudflare: Settings → Variables and Secrets → Add, тип Secret, имя `BOT_TOKEN`.

## 3. Настроить

1. Откройте адрес из шага 2 и нажмите «Настроить бота». Появятся меню, команды, описание и аватарка.
2. Откройте бота **с аккаунта @wiwentrack** и нажмите «Старт». Бот ответит «Вы владелец», и заявки пойдут вам.

Сделайте этот шаг до того, как дадите ссылку людям.

## 4. Кнопка приложения в профиле бота (по желанию)

@BotFather → `/mybots` → ваш бот → Bot Settings → Configure Mini App → Enable Mini App → `https://wiwentrack.github.io/app/`.
После этого заработают и прямые ссылки на приложение: `https://t.me/wiwentrack_bot?startapp=logo`.

## Ссылки

| Куда поставить | Ссылка |
|---|---|
| Везде | `https://t.me/wiwentrack_bot` |
| Под видео на YouTube | `https://t.me/wiwentrack_bot?start=yt` |
| В Telegram-канал | `https://t.me/wiwentrack_bot?start=tg` |
| Сразу на услугу | `https://t.me/wiwentrack_bot?start=yt_logo` (`logo`, `site`, `cards`, `avatar`, `montage`) |

Метка видна в заявке: «Откуда: YouTube».

## Как идёт заявка

- Приложение открыто красной кнопкой внизу чата: заявку передаёт сам Telegram, бот пересылает её владельцу и отвечает клиенту.
- Приложение открыто другой кнопкой или ссылкой: открывается чат с @wiwentrack и готовым текстом, клиент нажимает «Отправить». Так устроен Telegram: напрямую боту данные приходят только от кнопки под полем ввода.
- Бот не смог передать заявку: клиент получает кнопку с тем же готовым текстом.

## Если что-то не так

- Заявки не приходят: напишите боту `/start` с аккаунта @wiwentrack.
- Ключ попал к чужим: @BotFather → `/revoke`, новый ключ в `BOT_TOKEN`, снова «Настроить бота».
- Сменился аккаунт владельца: добавьте в Cloudflare переменную `OWNER_ID` с номером нового аккаунта, а имя поменяйте в `SUPPORT` (`worker.js`) и `TG_USER` (`content.py`).
- Поменяли `worker.js`: Cloudflare держит свою копию репозитория, файл нужно обновить и там.

Проверка: `node --test` в этой папке, настоящий Telegram не нужен.
