/* Rustomizator v5 — лендинг. Без сборки и внешних зависимостей.
   Всё, что меняет продавец, — в CONFIG. Ниже — независимые модули: каждый проверяет, есть ли его разметка на странице,
   поэтому один и тот же файл подключён и к главной, и к юридическим страницам. */

/* =====================================================================
   CONFIG — заполнить перед публикацией
   ===================================================================== */
const CONFIG = {
  version: '5.6.1',
  // Дата выхода текущей версии, например '12 октября 2026'. Обновляет конвейер релиза (RELEASE_GUIDE.md в репозитории
  // программы). Пусто — строка «Последнее обновление» не показывается.
  updated: '29 декабря 2026',

  // Канал до покупки. Контакт поддержки покупателей здесь не публикуем — он приходит после оплаты.
  support: {
    telegram: 'https://t.me/rustomizator',
    label: 'Telegram-канал (Обсудить)',
  },

  // Продавец — только в реквизитах юридических страниц (legal/*.html, закрыты от индексации). На главной — лишь ссылки на документы.

  // Тарифы. Сроки совпадают с теми, что умеет выдавать сервер лицензий (дни). «Навсегда» снят с продажи 21.11.2026.
  // contact: true — у тарифа ещё нет товара в Lava: кнопка ведёт в Telegram поддержки (CONFIG.contactUrl).
  // price — рубли числом. Скидок нет: зачёркнутых цен на сайте не показываем.
  // tariff — идентификатор тарифа для воркера (`worker/worker.js::TARIFFS`): кнопка «Купить» создаёт счёт Lava через воркер, и после
  // оплаты покупатель возвращается на download.html, где ключ появляется сам. url — страница товара lava.top (запасная, не используется).
  // badge — бейдж над названием; hot — главный тариф: широкая карточка над остальными, доводы (why) и таблица отличий.
  // short — подпись столбца в таблице отличий (на телефоне длинные названия не влезают).
  contactUrl: 'https://t.me/Rustomizator_bot?start=presale',
  plans: [
    {
      name: '7 дней',
      short: '7 дней',
      price: 299,
      desc: 'Проверить программу на своём ПК.',
      features: ['Все функции программы, 135 твиков', 'Ключ на 1 ПК', 'Срок — с момента активации'],
      tariff: '7',
      funpayOffer: '83341610',
    },
    {
      name: '30 дней',
      short: '30 дней',
      price: 549,
      desc: 'Для регулярной игры.',
      features: ['Все функции программы, 135 твиков', 'Ключ на 1 ПК', 'Срок — с момента активации', 'Поддержка в Telegram'],
      tariff: '30',
      funpayOffer: '83341612',
    },
    {
      name: '90 дней',
      short: '90 дней',
      price: 999,
      badge: 'Выгодно',
      desc: 'Три месяца по цене меньше двух.',
      features: ['Все функции программы, 135 твиков', 'Ключ на 1 ПК', '≈ 333 ₽ в месяц вместо 549 ₽', 'Поддержка в Telegram'],
      tariff: '90',
      funpayOffer: '83341687',
    },
    {
      name: 'Личная настройка ноутбука',
      short: 'Ноутбук',
      price: 1099,
      desc: 'Онлайн-сеанс в Discord для ноутбука + 90 дней программы.',
      features: ['90 дней программы', 'Андервольт процессора и видеокарты, где это открыто', 'Фирменная утилита производителя, режимы питания', 'Переключение на дискретную видеокарту (MUX), где есть', 'Windows, драйверы и Rust'],
      tariff: 'laptop',
      funpayOffer: '83341726',
    },
    {
      name: 'Личная настройка ПК',
      short: 'ПК',
      price: 1199,
      badge: 'Лучший товар',
      hot: true,
      pitch: 'Цель — выше FPS и ровнее кадр.',
      desc: 'Ищем запас производительности и подбираем настройки для игры без резких просадок. Результат зависит от вашей сборки и исходных настроек.',
      session: 'Обычно настраиваем через AnyDesk, для общения используем Discord.',
      why: [
        ['Rustomizator и Rust', 'Подбираем настройки программы и игры под ваш ПК.'],
        ['Максимум возможностей BIOS', 'Настраиваем BIOS по максимуму, который поддерживает ваша сборка. Список изменений согласуем заранее.'],
        ['Оптимизация Windows', 'Системные настройки меняем только через Rustomizator.'],
      ],
      tariff: 'pc_plus',
      funpayOffer: '83341753',
    },
    {
      name: 'Ultimate — ПК с нуля',
      short: 'Ultimate',
      price: 2499,
      later: 2999,
      launchLeft: 10,
      ultimate: true,
      desc: 'Полная оптимизация ПК с чистого листа: BIOS, система, драйверы, игра и замеры «до / после». Сеанс 3–5 часов в Discord.',
      groups: [
        ['Железо', ['BIOS с нуля: Re-Size BAR, C-states, режимы', 'Разгон и тайминги памяти с проверкой стабильности', 'Процессор: PBO / Curve Optimizer или андервольт', 'Видеокарта: кривая и тест стабильности']],
        ['Система', ['Чистая установка Windows и облегчение системы', 'Драйверы с нуля: чипсет, видео, сеть, звук', 'Образ идеальной системы — откат за 10 минут']],
        ['Игра и результат', ['Монитор, мышь, Rust: графика, бинды, ядра', 'Бенчмарк и замер FPS «до / после»', 'Повторная проверка через 2–4 недели', '6 месяцев программы + приоритетная поддержка']],
      ],
      tariff: 'ultimate',
      funpayOffer: '83341792',
    },
  ],

  // Таблица отличий тарифов: значения по порядку CONFIG.plans. true — есть, false — нет, строка — как есть.
  compare: [
    ['Срок программы', ['7 дней', '30 дней', '90 дней', '90 дней', '90 дней', '6 мес.']],
    ['Поддержка в Telegram', [false, true, true, true, true, true]],
    ['Личный сеанс', [false, false, false, 'Discord', 'AnyDesk + Discord', 'Discord']],
    ['Настройка BIOS', [false, false, false, false, true, true]],
    ['Разгон памяти и чистая Windows', [false, false, false, false, false, true]],
    ['Замер «до / после» и повторная проверка', [false, false, false, false, false, true]],
  ],

  // Отзывы покупателей (лента по центру страницы). Тексты — как у авторов; в «DRAGO» нецензурное слово скрыто звёздочками,
  // в отзыве «пак за 900» убрано сравнение с другим продавцом. Видео: poster и src лежат в assets/reviews/.
  // Выдуманных отзывов здесь быть не должно — только настоящие.
  reviews: [
    { nick: 'евросоюз', text: 'До нормальной оптимизации было в среднем 70 фпс с просадками и фризами (на зеоне). После оптимизации и переустановки винды и включения настройки в биосе — не помню какую точно — стало стабильных 110 фпс, с просадками до 90. Оптимизация отличная, и очень добрая и отзывчивая. Советую к покупке.' },
    { nick: 'Chamor', text: 'Покупал ещё давно, как проект открылся, фул оптимку: прибавило плавности и ±10 стабильных ФПС. Сейчас как опять начал играть в Раст — купил на 30 дней проги. Стала удобней. До новой проги было 30–20 ФПС в джунглях, щас 40–50 и больше. Также хочу поиграться с разгоном ПК, как-то страшно, а так всем советую.' },
    { nick: 'Lnaxi', text: 'Ну купил прогу, сомневался сначала, думал, что хрень какая-то, а оказалось бомба просто: ФПС увеличился, фризы пропали, так ещё и растяг имеется. Топ за свои деньги.' },
    { nick: 'Видеоотзыв', video: { src: 'assets/reviews/before-after.mp4', poster: 'assets/reviews/before-after.webp' }, text: 'Покупатель показал замер на своём ПК: было 81–87 FPS, стало 138–145 FPS, без просадок. Тариф «Навсегда + личная настройка».' },
    { nick: 'Sedo Fizz', text: 'Купил буст, думал, не сильно много ФПС даст. Бегал всё время с 40–50 ФПС с постоянными фризами. После оптимизации и настройки BIOS ФПС поднялся в 2 раза, сейчас бегаю в стабильные 70 без микрофризов и постоянных зависаний. Оптимизация полностью оправдывает свою стоимость. Очень вежливый и общительный админ.' },
    { nick: 'killed', text: 'Всё очень понравилось: админ, кроме того что сделал оптимизацию, ещё и помог мне во всём разобраться. ФПС прибавилось с 40 до 90, именно из-за доптимизации в биосе (помимо проги). Цена за услуги оправдана, я очень приятно удивлён.' },
    { nick: 'DRAGO', text: '+реп, подняло 30 фпс, плавность дало и а*у**ный владелец.' },
    { nick: '专用集成电路', text: 'Оптимизация топ, стало очень плавно, есть насыщенность и личная настройка, и это навсегда. Берите пак за 900 рублей, не пожалеете, ещё и биос настроят. Советую.' },
    { nick: 'Видеоотзыв', video: { src: 'assets/reviews/gameplay.mp4', poster: 'assets/reviews/gameplay.webp' }, text: 'Запись игры с оверлеем FPS от покупателя.' },
  ],

  // Замер фреймтайма. null — блок с графиком не показывается.
  // Публиковать только настоящий замер (например PresentMon, одинаковый маршрут до и после):
  // {
  //   rig: 'Ryzen 5 5600 · RTX 3060 · 16 ГБ · Windows 11 23H2',
  //   method: 'PresentMon, 60 с, сервер …, один маршрут',
  //   before: [/* мс на кадр */], after: [/* мс на кадр */],
  //   stats: [{ label: 'Средний фреймтайм', before: '…', after: '…' }],
  // }
  measurements: null,
};

/* =====================================================================
   Общие утилиты
   ===================================================================== */
const html = document.documentElement;

/* Движение интерфейса включено по умолчанию. На касании и узких экранах отдельно экономим на фоне.
   Для системного профиля есть ?fx=system, для диагностики — ?fx=noblur,nocanvas,noanim. */
const lowFx = window.matchMedia('(pointer: coarse), (max-width: 1024px)');
const fxFlags = new Set((new URLSearchParams(location.search).get('fx') || '').split(',').map((flag) => flag.trim()));
const forceFullMotion = fxFlags.has('full');
const reducedPreference = fxFlags.has('system') && !forceFullMotion
  ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
html.classList.toggle('fx-full', forceFullMotion);

['lite', 'noblur', 'nocanvas', 'noanim'].forEach((flag) => {
  if (fxFlags.has(flag) && !(forceFullMotion && flag === 'noanim')) html.classList.add('fx-' + flag);
});

function setMotionProfile() {
  const reduced = reducedPreference?.matches ?? false;
  html.classList.toggle('motion-reduced', reduced);
  html.classList.toggle('motion-full', !reduced);
  html.dispatchEvent(new Event('motion-profile-change'));
}
setMotionProfile();
reducedPreference?.addEventListener('change', setMotionProfile);

const motionAllowed = () => !html.classList.contains('fx-noanim');
const reducedMotion = () => html.classList.contains('motion-reduced');
const decorativeMotion = () => motionAllowed() && !reducedMotion();
const motionDuration = (full, short = 160) => reducedMotion() ? short : full;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text != null) node.textContent = text;
  return node;
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
// Доля пути до цели за dt секунд при «скорости» rate — плавность не зависит от частоты кадров.
const damp = (dt, rate) => 1 - Math.exp(-rate * dt);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Колбэки «интро началось» (класс is-ready на <html>).
const readyCallbacks = [];
const onReady = (cb) => { if (html.classList.contains('is-ready')) cb(); else readyCallbacks.push(cb); };

/* =====================================================================
   Модуль: значения из CONFIG (версия, контакты, продавец, год)
   ===================================================================== */
(function applyConfig() {
  $$('[data-version]').forEach((n) => { n.textContent = 'v' + CONFIG.version; });
  $$('[data-updated]').forEach((n) => {
    if (!CONFIG.updated) return;
    n.textContent = 'Последнее обновление: ' + CONFIG.updated;
    n.hidden = false;
  });
  $$('[data-year]').forEach((n) => { n.textContent = String(new Date().getFullYear()); });

  $$('[data-support="telegram"]').forEach((a) => {
    a.href = CONFIG.support.telegram;
    a.target = '_blank';
    a.rel = 'noopener';
    if (!a.textContent.trim()) a.textContent = CONFIG.support.label;
  });
})();

// Окно оформления заказа; настоящую функцию ставит модуль payModal ниже.
let openPay = () => {};
// Сервер лицензий (Cloudflare Worker): оформление счёта Lava и выдача ключа после оплаты.
const LICENSE_API = location.hostname === 'ru.rustomizator.com' ? '' : 'https://rustomizator-license.rustomizator-auth.workers.dev';
const CHECKOUT_TIMEOUT_MS = 30000; // счёт обычно создаётся до 5 с, иногда до 30; дольше — окно ошибки с оплатой напрямую в Lava
// Поддержка и вопросы до покупки — бот с deep-link: ссылки с data-support-link / data-presale-link получают адрес отсюда.
const SUPPORT_URL = 'https://t.me/Rustomizator_bot?start=support';
const PRESALE_URL = 'https://t.me/Rustomizator_bot?start=presale';
document.querySelectorAll('[data-support-link]').forEach((a) => { a.href = SUPPORT_URL; });
document.querySelectorAll('[data-presale-link]').forEach((a) => { a.href = PRESALE_URL; });

/* Токен браузера покупателя (UUIDv4): создаётся при первом визите и уходит на сервер вместе со счётом. По нему любая страница
   сайта находит оплаченный заказ и показывает ключ, даже если Lava не вернула покупателя сюда. */
const CLIENT_TOKEN_KEY = 'rustomizator_client_token';
const UUID4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function clientToken() {
  try {
    const saved = localStorage.getItem(CLIENT_TOKEN_KEY);
    if (saved && UUID4.test(saved)) return saved;
    const fresh = makeUuid4();
    localStorage.setItem(CLIENT_TOKEN_KEY, fresh);
    return fresh;
  } catch {
    return makeUuid4(); // хранилище закрыто: токен живёт до перезагрузки, сервер сможет найти заказ по секретной сессии
  }
}
function makeUuid4() {
  if (crypto.randomUUID) return crypto.randomUUID();
  const b = crypto.getRandomValues(new Uint8Array(16));
  b[6] = (b[6] & 0x0f) | 0x40;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
/* Прогрев соединения с сервером оплаты. Из РФ рукопожатие TLS с Cloudflare идёт ~4 с; если открыть его заранее (пока человек
   смотрит тарифы и вводит почту), «Купить» создаёт счёт без этой паузы. Лёгкий GET, не чаще раза в 20 с, ничего не меняет. */
let warmAt = 0;
function sessionQueueLink(plan, key) {
  if (!['pc_plus', 'life_plus', 'laptop', 'ultimate'].includes(plan) || !key) return null;
  const block = document.createElement('section');
  block.className = 'queue-invite';
  block.innerHTML = '<h3>Очередь на личную настройку</h3>' +
    '<p>Откройте бота и нажмите «Старт». Ключ уже в ссылке. При необходимости скопируйте его и отправьте вручную. Бот сообщит ваше место и позовёт, когда подойдёт очередь.</p>' +
    '<a class="btn btn-primary" target="_blank" rel="noopener noreferrer">Встать в очередь</a>';
  block.querySelector('a').href = 'https://t.me/rustomochered_bot?start=' + encodeURIComponent(key);
  return block;
}

function warmCheckout() {
  if (Date.now() - warmAt < 20000) return;
  warmAt = Date.now();
  window.rzRelease.lookup('/api/check-session?token=' + encodeURIComponent(clientToken()), { cache: 'no-store' }).catch(() => {});
}
/** Ответ /api/check-session: { success, key, plan, invoice_id, download_url } или { success:false, pending }. null — нет связи. */
async function checkSession() {
  try {
    const res = await window.rzRelease.lookup('/api/check-session?token=' + encodeURIComponent(clientToken()), { cache: 'no-store' });
    return await res.json();
  } catch {
    return null;
  }
}
window.rzCheckSession = checkSession;
/** Кнопка «Получить в Telegram»: бот по токену заказа пришлёт ключ, актуальный файл и инструкцию (и сам /start нажимать не нужно). */
const BOT_NAME = 'Rustomizator_bot';
function telegramLink(session, extraClass) {
  const a = document.createElement('a');
  a.className = 'btn btn-primary ' + (extraClass || '');
  a.href = 'https://t.me/' + BOT_NAME + '?start=o_' + session;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.textContent = 'Получить ключ и файл в Telegram';
  return a;
}
window.rzTelegramLink = telegramLink;
const rub = (n) => n.toLocaleString('ru-RU') + ' ₽';

/* =====================================================================
   Модуль: тарифы
   ===================================================================== */
(function renderPlans() {
  const root = $('#plans');
  if (!root) return;
  const motionObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => target.classList.toggle('is-tier-visible', isIntersecting));
  });
  const buy = (plan, cls, label) => {
    const button = el(plan.contact ? 'a' : 'button', cls + ' tier-buy', label);
    const ring = el('span', 'buy-ring');
    ring.setAttribute('aria-hidden', 'true');
    button.append(ring);
    if (plan.contact) {
      button.href = CONFIG.contactUrl;
      button.target = '_blank';
      button.rel = 'noopener';
    } else {
      button.type = 'button';
      button.setAttribute('aria-haspopup', 'dialog');
      button.addEventListener('click', () => openPay(plan, button));
      ['pointerenter', 'touchstart', 'focus'].forEach((ev) => button.addEventListener(ev, warmCheckout, { passive: true }));
    }
    return button;
  };

  // Главный тариф — оффер, состав сеанса и сравнение тарифов.
  const star = CONFIG.plans.find((p) => p.hot);
  const featuredCard = $('#plan-star');
  const offer = $('#star-offer');
  if (star && offer && featuredCard) {
    motionObserver.observe(featuredCard);
    const top = el('div', 'plan-top');
    if (star.badge) top.append(el('span', 'plan-badge star-badge', star.badge));
    offer.append(top);
    offer.append(el('h3', 'star-name', star.name));
    if (star.pitch) offer.append(el('p', 'star-pitch', star.pitch));
    if (star.desc) offer.append(el('p', 'star-desc', star.desc));
    const row = el('div', 'star-price-row');
    row.append(el('b', 'star-price', rub(star.price)), el('span', 'star-included', '90 дней Rustomizator Full'));
    offer.append(row);
    const starButton = buy(star, 'btn btn-lg star-buy', 'Купить с личной настройкой');
    offer.append(starButton);
    if (star.session) {
      const session = el('p', 'star-session');
      session.append(el('b', null, 'AnyDesk + Discord'), document.createTextNode(' ' + star.session));
      offer.append(session);
    }

    const scope = $('#star-scope');
    const list = el('ul', 'star-why');
    star.why.forEach(([head, copy]) => {
      const item = el('li');
      item.append(el('b', null, head), el('p', null, copy));
      list.append(item);
    });
    scope?.append(el('h4', 'star-scope-title', 'Что настроим'), list);
  } else {
    featuredCard?.remove();
  }

  const table = $('#cmp-table');
  if (table && CONFIG.compare) {
    const head = el('tr');
    head.append(el('th', null, ''));
    CONFIG.plans.forEach((p) => {
      const th = el('th', p.hot ? 'is-star' : null, p.short || p.name);
      th.scope = 'col';
      head.append(th);
    });
    const thead = el('thead');
    thead.append(head);
    const tbody = el('tbody');
    const cell = (v, hot) => {
      const td = el('td', hot ? 'is-star' : null);
      if (v === true) { td.append(el('span', 'cmp-yes')); td.setAttribute('aria-label', 'есть'); }
      else if (v === false) { td.append(el('span', 'cmp-no')); td.setAttribute('aria-label', 'нет'); }
      else td.textContent = v;
      return td;
    };
    CONFIG.compare.forEach(([label, values]) => {
      const tr = el('tr');
      const th = el('th', null, label);
      th.scope = 'row';
      tr.append(th);
      values.forEach((v, i) => tr.append(cell(v, CONFIG.plans[i] && CONFIG.plans[i].hot)));
      tbody.append(tr);
    });
    const price = el('tr', 'cmp-price');
    const pth = el('th', null, 'Цена');
    pth.scope = 'row';
    price.append(pth);
    CONFIG.plans.forEach((p) => price.append(cell(rub(p.price), p.hot)));
    tbody.append(price);
    table.append(thead, tbody);
  }

  // Остальные тарифы — спокойные карточки под главным.
  CONFIG.plans.filter((p) => !p.hot && !p.ultimate).forEach((plan) => {
    const card = el('article', 'plan glass glass-strong reveal');
    card.dataset.tariff = plan.tariff;
    if (plan.tariff === '90') {
      card.classList.add('plan-featured');
      const aura = el('span', 'plan-aura');
      aura.setAttribute('aria-hidden', 'true');
      card.append(aura);
      motionObserver.observe(card);
    } else if (plan.tariff === 'laptop') {
      card.classList.add('plan-laptop');
    }
    if (plan.badge) {
      const top = el('div', 'plan-top');
      top.append(el('span', 'plan-badge is-deal', plan.badge));
      card.append(top);
    }
    card.append(el('h3', null, plan.name));
    const row = el('div', 'plan-price-row');
    row.append(el('b', 'plan-price', rub(plan.price)));
    card.append(row);
    if (plan.desc) card.append(el('p', 'plan-desc', plan.desc));
    const list = el('ul');
    plan.features.forEach((f, index) => {
      if (index < 3) list.append(el('li', null, f));
      else list.lastElementChild.append(el('span', 'plan-feature-extra', f));
    });
    card.append(list);
    card.append(buy(plan, 'btn btn-block plan-buy', plan.contact ? 'Оформить в Telegram' : 'Купить'));
    root.append(card);
  });

  // Ultimate следует за главным тарифом и подписками.
  const ult = CONFIG.plans.find((p) => p.ultimate);
  if (ult) {
    const card = el('article', 'ult glass-strong reveal');
    card.id = 'plan-ultimate';
    const border = el('span', 'ult-border');
    border.setAttribute('aria-hidden', 'true');
    card.append(border);
    const inner = el('div', 'ult-inner');
    const glow = el('span', 'ult-glow');
    const glowBack = el('span', 'ult-glow ult-glow-2');
    [glow, glowBack].forEach((layer) => layer.setAttribute('aria-hidden', 'true'));
    inner.append(glow, glowBack);
    const head = el('div', 'ult-head');

    const left = el('div', 'ult-title');
    const top = el('div', 'plan-top');
    top.append(el('span', 'plan-badge ult-badge', 'НОВИНКА · МАКСИМУМ'));
    left.append(top);
    const h = el('h3');
    h.append(el('span', 'ult-kicker', 'Ultimate'), el('span', 'ult-sub', 'Полная оптимизация ПК с нуля'));
    left.append(h);
    if (ult.desc) left.append(el('p', 'ult-desc', ult.desc));
    const chips = el('ul', 'ult-chips');
    ['BIOS и разгон памяти', 'Чистая Windows', 'Замер «до / после»', '6 месяцев программы'].forEach((t) => chips.append(el('li', null, t)));
    left.append(chips);

    const pr = el('div', 'ult-price');
    if (ult.launchLeft) {
      const seats = el('div', 'ult-seats');
      seats.append(el('b', null, String(ult.launchLeft)), el('span', null, 'мест из 10 по стартовой цене'));
      const bar = el('div', 'ult-bar');
      const fill = el('i');
      fill.style.width = (ult.launchLeft / 10) * 100 + '%';
      bar.append(fill);
      seats.append(bar);
      pr.append(seats);
    }
    const row = el('div', 'plan-price-row');
    row.append(el('b', 'plan-price', rub(ult.price)));
    if (ult.later) row.append(el('s', 'plan-old', rub(ult.later)));
    pr.append(row);
    if (ult.later) pr.append(el('p', 'ult-note', 'Для первых ' + ult.launchLeft + ' покупателей. Дальше — ' + rub(ult.later) + '.'));
    pr.append(buy(ult, 'btn btn-primary btn-lg ult-buy', ult.contact ? 'Записаться в Telegram' : 'Забрать по стартовой цене'));
    head.append(left, pr);
    inner.append(head);

    const groups = el('div', 'ult-groups');
    (ult.groups || []).forEach(([title, items]) => {
      const g = el('div', 'ult-group');
      g.append(el('h4', null, title));
      const ul = el('ul');
      items.forEach((t) => ul.append(el('li', null, t)));
      g.append(ul);
      groups.append(g);
    });
    inner.append(groups);
    card.append(inner);
    root.after(card);
  }
})();

/* =====================================================================
   Модуль оформления заказа: счёт Lava или лот FunPay выбранного тарифа.
   Закрытие — крестик, Esc, клик мимо окна; фокус возвращается на кнопку «Купить».
   ===================================================================== */
(function payModal() {
  const dlg = $('#pay');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const title = $('#pay-title', dlg);
  const status = $('#pay-status', dlg);
  const funpay = $('#pay-funpay', dlg);
  const offer = $('a', funpay);
  const funpayToggle = $('.funpay-toggle', funpay);
  const funpayPanel = $('#funpay-panel', funpay);
  function expandFunpay(expanded) {
    funpayToggle.setAttribute('aria-expanded', String(expanded));
    funpayPanel.inert = !expanded;
  }
  funpayToggle.addEventListener('click', () => expandFunpay(funpayToggle.getAttribute('aria-expanded') !== 'true'));
  let opener = null;
  let closing = 0;
  let selectedTariff = '';
  let selectedPlanUrl = '';
  let working = false;
  const card = $('.pay-card', dlg);
  const orb = $('.pay-orb', dlg);
  let flight = [];

  function stopFlight() {
    flight.forEach((animation) => animation.cancel());
    flight = [];
    if (orb) orb.hidden = true;
  }

  function launchPay(bounds) {
    if (!bounds || !decorativeMotion() || !orb?.animate) return;
    const x = bounds.left + bounds.width / 2;
    const y = bounds.top + bounds.height / 2;
    const viewport = window.visualViewport;
    const centerX = viewport ? viewport.offsetLeft + viewport.width / 2 : innerWidth / 2;
    const centerY = viewport ? viewport.offsetTop + viewport.height / 2 : innerHeight / 2;
    const at = (left, top, size) => `translate3d(${left}px, ${top}px, 0) translate(-50%, -50%) scale(${size})`;
    dlg.classList.add('has-flight');
    orb.hidden = false;
    const travel = orb.animate([
      { transform: at(x, y, .06), opacity: 0, offset: 0 },
      { transform: at(x, y, .42), opacity: 1, offset: .16, easing: 'cubic-bezier(.27,.65,.25,1)' },
      { transform: at(centerX, centerY, 1), opacity: 1, offset: .73 },
      { transform: at(centerX, centerY, 1.65), opacity: 0, offset: 1 },
    ], { duration: 410, fill: 'both' });
    const unfold = card.animate([
      { opacity: 0, transform: 'scale(.94)' },
      { opacity: 1, transform: 'none' },
    ], { duration: 220, delay: 294, fill: 'backwards', easing: 'cubic-bezier(.16,1,.3,1)' });
    flight = [travel, unfold];
    travel.addEventListener('finish', () => { if (flight.includes(travel)) orb.hidden = true; });
  }
  html.addEventListener('motion-profile-change', () => { if (!decorativeMotion()) stopFlight(); });

  const say = (text, kind) => {
    if (!status) return;
    status.textContent = text;
    status.dataset.kind = kind || '';
    status.hidden = !text;
  };

  openPay = (plan, from) => {
    if (dlg.open) return;
    const bounds = from?.getBoundingClientRect();
    warmCheckout();
    opener = from;
    promoFeedback();
    selectedTariff = plan.tariff || '';
    expandFunpay(false);
    funpay.hidden = !plan.funpayOffer;
    funpay.inert = false;
    if (plan.funpayOffer) offer.href = 'https://funpay.com/lots/offer?id=' + plan.funpayOffer;
    else offer.removeAttribute('href');
    selectedPlanUrl = /^https:\/\/app\.lava\.top\//.test(plan.url || '') ? plan.url : '';
    working = false;
    dlg.classList.remove('is-busy');
    say('', '');
    clearTimeout(closing);
    closing = 0;
    title.textContent = plan.name + ' — ' + rub(plan.price);
    dlg.classList.remove('is-closing');
    dlg.showModal();
    html.classList.add('is-modal');
    launchPay(bounds);
  };
  const finishClose = () => {
    closing = 0;
    dlg.classList.remove('is-closing', 'has-flight');
    dlg.close();
    html.classList.remove('is-modal');
    opener?.focus();
  };
  const close = () => {
    if (!dlg.open || closing) return;
    const visible = Number(getComputedStyle(card).opacity);
    stopFlight();
    if (visible < .05) { finishClose(); return; }
    if (!motionAllowed()) { finishClose(); return; }
    card.style.setProperty('--pay-close-opacity', visible);
    dlg.classList.add('is-closing');
    closing = setTimeout(finishClose, motionDuration(280, 160));
  };
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  $('.pay-x', dlg).addEventListener('click', close);

  // Способ оплаты: валюта счёта и, для СБП и PayPal, провайдер Lava (его выбирает воркер по `method`).
  const CURRENCY = { sbp: 'RUB', 'card-ru': 'RUB', 'card-by': 'RUB', 'card-ua': 'USD', paypal: 'USD', europe: 'EUR', 'applepay-usd': 'USD', 'applepay-eur': 'EUR' };
  // @юзернейм Telegram (необязательно): для учёта заказа; доставка в бот требует привязки через ссылку покупки. Запоминаем для следующих покупок.
  const tgInput = $('#pay-tg', dlg);
  // Почта обязательна: её вводит сам покупатель (требование Lava), в счёт уходит без подстановок. Запоминаем для следующих покупок.
  const promoInput = $('#pay-promo', dlg);
  const promoHint = $('#pay-promo-hint', dlg);
  const promoCode = () => (promoInput?.value || '').trim().toUpperCase();
  const promoFeedback = (message = '') => {
    if (!promoInput) return;
    promoInput.setAttribute('aria-invalid', String(Boolean(message)));
    promoHint.textContent = message || (promoCode()
      ? 'Скидку проверит Lava.top. Сверьте сумму до оплаты. Для FunPay код не действует.'
      : 'Только для оплаты через Lava.top.');
    promoHint.style.color = message ? '#ffb8be' : '';
    if (message) promoInput.focus();
  };
  promoInput?.addEventListener('input', () => promoFeedback());
  const emailInput = $('#pay-email', dlg);
  const EMAIL_RE = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,24}$/;
  try { if (emailInput && !emailInput.value) emailInput.value = localStorage.getItem('rz_email') || ''; } catch { /* хранилище недоступно */ }
  if (emailInput) emailInput.addEventListener('input', () => { emailInput.removeAttribute('aria-invalid'); });
  if (emailInput) emailInput.addEventListener('focus', warmCheckout);
  const TG_RE = /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/;
  try { if (tgInput && !tgInput.value) tgInput.value = localStorage.getItem('rz_tg') || ''; } catch { /* хранилище недоступно */ }
  if (tgInput) tgInput.addEventListener('input', () => { tgInput.removeAttribute('aria-invalid'); });

  // Идемпотентность: один ключ на тариф + способ оплаты в течение 30 минут — повтор не плодит счета (воркер вернёт тот же).
  const CK = 'rz_checkout';
  const KEY_RE = /^[A-Za-z0-9_-]{16,64}$/;
  const ORDER_RE = /^[0-9a-f]{32}$/;
  let memRef = null;
  const readRef = () => { try { return JSON.parse(sessionStorage.getItem(CK) || 'null'); } catch { return null; } };
  const saveRef = (ref) => { memRef = ref; try { sessionStorage.setItem(CK, JSON.stringify(ref)); } catch { /* ключ живёт в памяти */ } };
  const checkoutRef = (tariff, method, promo, email) => {
    const saved = readRef() || memRef;
    if (saved && saved.tariff === tariff && saved.method === method && (saved.promo || '') === promo && saved.email === email && KEY_RE.test(saved.key || '') && Date.now() - saved.at < 30 * 60 * 1000) return saved;
    const bytes = crypto.getRandomValues(new Uint8Array(24));
    const ref = { key: Array.from(bytes, (x) => x.toString(16).padStart(2, '0')).join(''), tariff, method, promo, email, order_id: '', at: Date.now() };
    saveRef(ref);
    return ref;
  };

  const pricing = document.getElementById('pricing');
  if (pricing && 'IntersectionObserver' in window) {
    new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) warmCheckout(); }).observe(pricing);
  }
  let lastMethod = null;
  const methods = $$('button[data-method]', dlg);
  const setBusy = (on, m) => {
    working = on;
    if (promoInput) promoInput.disabled = on;
    funpay.inert = on;
    dlg.classList.toggle('is-busy', on);
    methods.forEach((b) => { b.disabled = on; b.removeAttribute('aria-busy'); });
    if (on && m) m.setAttribute('aria-busy', 'true');
  };
  const badEmail = () => {
    if (emailInput) { emailInput.setAttribute('aria-invalid', 'true'); emailInput.focus(); }
    say('Укажите действующую почту — на неё придёт чек Lava.', 'error');
  };
  const checkout = async (m) => {
    if (!selectedTariff || working) return;
    const email = emailInput ? emailInput.value.trim() : '';
    if (!EMAIL_RE.test(email) || email.length > 254) { badEmail(); return; }
    try { localStorage.setItem('rz_email', email); } catch { /* ok */ }
    const tg = tgInput ? tgInput.value.trim().replace(/^https?:\/\/t\.me\//i, '') : '';
    if (tg && !TG_RE.test(tg)) {
      tgInput.setAttribute('aria-invalid', 'true');
      say('Юзернейм Telegram: 5–32 символа, латиница, цифры и «_» (например @rustomizator). Или оставьте поле пустым.', 'error');
      tgInput.focus();
      return;
    }
    try { localStorage.setItem('rz_tg', tg); } catch { /* ok */ }
    const promo = promoCode();
    if (promo && !/^[A-Z0-9_-]{3,36}$/.test(promo)) {
      promoFeedback('Введите от 3 до 36 символов. Подойдут латинские буквы, цифры, дефис и подчёркивание.');
      return;
    }
    lastMethod = m;
    const method = m.dataset.method;
    setBusy(true, m);
    say('Создаём счёт на оплату… Обычно до 5 секунд, иногда до 30 — не закрывайте окно.', 'info');
    const ref = checkoutRef(selectedTariff, method, promo, email);
    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), CHECKOUT_TIMEOUT_MS);
    let data = null;
    let timedOut = false;
    try {
      const res = await fetch(LICENSE_API + '/api/checkout', {
        signal: abort.signal,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // method — чтобы воркер запросил у Lava именно этот способ; currency — для старых версий воркера.
        body: JSON.stringify({
          tariff: selectedTariff,
          method,
          currency: CURRENCY[method] || 'RUB',
          client_token: clientToken(),
          email,
          promoCode: promo || undefined,
          tg_username: tg || undefined,
          idempotency_key: ref.key,
          order_id: ORDER_RE.test(ref.order_id || '') ? ref.order_id : undefined,
        }),
        cache: 'no-store',
      });
      data = await res.json().catch(() => null);
      if (!res.ok && data) data.ok = false;
    } catch {
      data = null;
      timedOut = abort.signal.aborted;
    } finally {
      clearTimeout(timer);
    }
    const order = data && (data.order_id || data.session);
    if (ORDER_RE.test(order || '')) { ref.order_id = order; saveRef(ref); }
    const url = data && data.ok ? (typeof data.url === 'string' ? data.url : data.payment_url) : '';
    if (typeof url === 'string' && /^https:\/\//.test(url)) {
      // Номер сессии запоминаем: если вкладка закроется после оплаты, ключ откроется на download.html без ссылки.
      try { localStorage.setItem('rz_session', String(data.session || order || '')); localStorage.setItem('rz_pending', '1'); } catch { /* хранилище недоступно */ }
      window.location.href = url; // сразу, та же вкладка: Lava вернёт покупателя на сайт сама
      return;
    }
    setBusy(false);
    say('', '');
    const code = data && data.code;
    if (code === 'bad_promo' || code === 'promo_rejected') {
      promoFeedback('Счёт с промокодом не создан. Проверьте код, срок действия и выбранный тариф.');
      return;
    }
    if (code === 'bad_email') { badEmail(); return; }
    payError(timedOut ? 'timeout' : code, m, !data || timedOut || code === 'lava_error');
  };
  methods.forEach((m) => m.addEventListener('click', () => checkout(m)));
  // Возврат кнопкой «Назад» с Lava: страница из кэша браузера не должна остаться с заблокированными кнопками.
  window.addEventListener('pageshow', (e) => { if (e.persisted) { setBusy(false); say('', ''); } });

  /* Окно ошибки: «Повторить» (тот же ключ идемпотентности) и «Написать в поддержку». Esc закрывает только его. */
  const alertDlg = $('#pay-error');
  const TEXTS = {
    default: 'Попробуйте ещё раз или напишите нам в поддержку — поможем оформить оплату вручную.',
    not_configured: 'Оплата временно недоступна. Напишите в поддержку — оформим вручную.',
    rate_limited: 'Слишком много попыток подряд. Подождите пару минут и нажмите «Повторить» или напишите в поддержку.',
    bad_tariff: 'Не удалось определить тариф. Обновите страницу или напишите в поддержку — оформим вручную.',
    timeout: 'Платёжная система не ответила за 30 секунд. Можно оплатить сразу на lava.top напрямую, нажать «Повторить» или написать в поддержку.',
  };
  const NO_RETRY = new Set(['not_configured', 'bad_tariff']);
  let backTo = null;
  function payError(code, from, offerDirect) {
    if (!alertDlg || typeof alertDlg.showModal !== 'function') { say(TEXTS[code] || TEXTS.default, 'error'); return; }
    backTo = from;
    const retry = $('[data-retry]', alertDlg);
    $('#pay-error-text', alertDlg).textContent = TEXTS[code] || TEXTS.default;
    retry.hidden = NO_RETRY.has(code);
    const direct = $('[data-direct]', alertDlg);
    const showDirect = !!(offerDirect && selectedPlanUrl);
    if (direct) { direct.hidden = !showDirect; if (showDirect) direct.href = selectedPlanUrl; }
    alertDlg.showModal();
    (showDirect ? direct : retry.hidden ? $('[data-support-link]', alertDlg) : retry).focus();
  }
  if (alertDlg && typeof alertDlg.showModal === 'function') {
    alertDlg.addEventListener('close', () => { if (dlg.open && backTo && document.contains(backTo)) backTo.focus(); });
    // Chrome объединяет окна, открытые без нового действия пользователя, и одно Esc закрыло бы и ошибку, и окно оплаты.
    // Поэтому Esc при открытой ошибке перехватываем на keydown и закрываем только её.
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !alertDlg.open) return;
      e.preventDefault();
      e.stopPropagation();
      alertDlg.close();
    }, true);
    dlg.addEventListener('cancel', (e) => { if (alertDlg.open) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    $('.pay-x', alertDlg).addEventListener('click', () => alertDlg.close());
    alertDlg.addEventListener('click', (e) => { if (e.target === alertDlg) alertDlg.close(); });
    $('[data-retry]', alertDlg).addEventListener('click', () => {
      alertDlg.close();
      if (lastMethod) checkout(lastMethod);
    });
  }
})();

/* Если Lava вернула покупателя на главную (а не на download.html), но дописала токен заказа или номер счёта (`session`, `invoiceId`),
   переносим его на страницу выдачи с теми же параметрами — ключ покажется без ручных действий. Сам по себе принудительных
   перенаправлений на «/» на сайте нет. */
(function lavaReturn() {
  if (/download\.html$/.test(location.pathname)) return;
  const q = decodeURIComponent(location.search);
  if (/(?:^|[?&])(?:session|invoiceId|invoice_id|contractId)=/i.test(q)) location.replace('download.html' + location.search);
})();

/* Возврат из Lava после отмены или неудачной оплаты: ?pay=cancel|failed#pricing — убираем параметр, остаёмся у тарифов. */
(function payReturn() {
  const params = new URLSearchParams(location.search);
  if (!params.has('pay')) return;
  history.replaceState(null, '', location.pathname + (location.hash || '#pricing'));
})();

/* =====================================================================
   Модуль: интро — заголовок по словам, лесенка задержек, старт после шрифтов
   ===================================================================== */
(function intro() {
  $$('[data-split]').forEach((node) => {
    const out = document.createDocumentFragment();
    const wrapWord = (inner) => {
      inner.classList.add('w-in', 'intro');
      const w = el('span', 'w');
      w.append(inner);
      out.append(w);
    };
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        // Делим только по обычным пробелам: «в&nbsp;Rust» остаётся одним словом.
        child.textContent.split(/([ \t\n]+)/).forEach((part) => {
          if (!part) return;
          if (/^[ \t\n]+$/.test(part)) out.append(document.createTextNode(' '));
          else wrapWord(el('span', null, part));
        });
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        wrapWord(child);
      }
    });
    node.replaceChildren(out);
  });

  $$('.intro').forEach((n, i) => n.style.setProperty('--intro-d', 180 + i * 70 + 'ms'));

  const start = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    html.classList.add('is-ready');
    readyCallbacks.splice(0).forEach((cb) => cb());
  }));
  const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.race([fonts, wait(700)]).then(start);
})();

/* =====================================================================
   Модуль: появление при прокрутке
   ===================================================================== */
const onReveal = new Map(); // элемент → колбэк при первом появлении

(function setupReveal() {
  // Порядковые номера для лесенок внутри плиток (полосы категорий, уровни буста, таймлайн).
  [['.cats li'], ['.levels .lvl-bar'], ['.timeline i']].forEach(([sel]) => {
    $$(sel).forEach((n, i) => n.style.setProperty('--k', i));
  });

  const items = $$('.reveal');
  const counters = new Map();
  items.forEach((node) => {
    const i = counters.get(node.parentElement) || 0;
    node.style.setProperty('--delay', Math.min(i, 6) * 90 + 'ms');
    counters.set(node.parentElement, i + 1);
  });

  const show = (node) => {
    node.classList.add('is-in');
    // После появления задержка не нужна — иначе ховер отзывался бы с опозданием.
    const delay = parseFloat(node.style.getPropertyValue('--delay')) || 0;
    setTimeout(() => node.style.setProperty('--delay', '0ms'), delay + motionDuration(500));
    const cb = onReveal.get(node);
    if (cb) { onReveal.delete(node); cb(); }
  };

  if (!('IntersectionObserver' in window)) {
    items.forEach(show);
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.intersectionRatio < 0.2) return;
      show(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  items.forEach((node) => io.observe(node));
  if (!motionAllowed()) items.forEach(show);
})();

/* =====================================================================
   Модуль: демо окна — тумблеры категорий, шкала готовности на пружине, «живой» таймер
   ===================================================================== */
(function heroDemo() {
  const gauge = $('#g-gauge');
  if (!gauge) return;
  const fill = $('#g-fill');
  const glow = $('#g-glow');
  const dot = $('#g-dot');
  const num = $('#g-num');
  const ticks = $('#g-ticks');
  const status = $('#g-status');
  const cta = $('#g-cta');
  const ctaText = $('#g-cta-text');
  const note = $('#g-note');
  const timer = $('#g-timer');
  const onCount = $('#g-on');
  const rows = $$('#g-toggles li');
  const sws = rows.map((li) => $('.sw', li));
  const W = sws.map((b) => Number(b.dataset.w) || 0);
  const TOTAL = W.reduce((a, b) => a + b, 0) || 1;
  $('#g-total').textContent = String(TOTAL);

  const FROM = 20;  // как на скриншоте «до»
  const TO = 100;   // как на скриншоте «после»
  const C = 60;
  const R = 50;
  const START = 135;
  const SWEEP = 270;
  const polar = (deg, r = R) => {
    const a = (deg * Math.PI) / 180;
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  };

  // Засечки шкалы — загораются по очереди при «включении».
  const ns = 'http://www.w3.org/2000/svg';
  for (let i = 0; i <= 40; i++) {
    const major = i % 5 === 0;
    const ang = START + (SWEEP * i) / 40;
    const [x0, y0] = polar(ang, 42);
    const [x1, y1] = polar(ang, major ? 35 : 38);
    const ln = document.createElementNS(ns, 'line');
    ln.setAttribute('x1', x0.toFixed(2)); ln.setAttribute('y1', y0.toFixed(2));
    ln.setAttribute('x2', x1.toFixed(2)); ln.setAttribute('y2', y1.toFixed(2));
    if (major) ln.setAttribute('class', 'major');
    ln.style.setProperty('--td', i * 22 + 'ms');
    ticks.append(ln);
  }

  // Тона и вердикты — как в интерфейсе (ScoreGauge.tsx, i18n dash.verdict.*).
  const TONES = { bad: ['#ff5252', '#ff9100'], warn: ['#ff9100', '#ffd54a'], info: ['#0284c7', '#0052cc'], ok: ['#00e676', '#0284c7'] };
  const VERDICT = {
    bad: 'Система засорена и имеет высокий input lag',
    warn: 'Есть что улучшить',
    info: 'Неплохо, но можно лучше',
    ok: 'Система готова к игре',
  };
  const toneOf = (v) => (v < 40 ? 'bad' : v < 60 ? 'warn' : v < 80 ? 'info' : 'ok');

  let statusTimer = 0;
  const setStatus = (text, instant) => {
    clearTimeout(statusTimer);
    if (instant || !motionAllowed()) { status.textContent = text; status.classList.remove('is-swapping'); return; }
    status.classList.add('is-swapping');
    statusTimer = setTimeout(() => { status.textContent = text; status.classList.remove('is-swapping'); }, motionDuration(220, 120));
  };
  const burst = () => {
    gauge.classList.remove('is-burst');
    void gauge.offsetWidth; // перезапуск анимации
    gauge.classList.add('is-burst');
  };

  let tone = '';
  const paint = (v) => {
    const p = clamp(v, 0, 100);
    fill.style.strokeDasharray = `${p.toFixed(2)} 100`;
    glow.style.strokeDasharray = `${p.toFixed(2)} 100`;
    const [x, y] = polar(START + (SWEEP * p) / 100);
    dot.setAttribute('cx', x.toFixed(2));
    dot.setAttribute('cy', y.toFixed(2));
    num.textContent = String(Math.round(p));
    const t = toneOf(Math.round(p));
    if (t !== tone) {
      const first = !tone;
      tone = t;
      gauge.style.setProperty('--g-from', TONES[t][0]);
      gauge.style.setProperty('--g-to', TONES[t][1]);
      gauge.classList.toggle('is-lit', t === 'ok');
      gauge.setAttribute('aria-label', `Готовность ПК: ${VERDICT[t]}`);
      setStatus(VERDICT[t], first);
      if (t === 'ok' && !first) burst();
    }
  };

  // Пружина как у гейджа в приложении (stiffness 64, damping 15).
  const on = sws.map(() => false);
  const sumOn = () => on.reduce((s, v, i) => s + (v ? W[i] : 0), 0);
  let shown = FROM;
  let vel = 0;
  let target = FROM;
  let raf = 0;
  let last = 0;
  let compactStart = 0;
  let compactFrom = FROM;
  const step = (now) => {
    if (reducedMotion()) {
      if (!compactStart) { compactStart = now; compactFrom = shown; }
      const progress = Math.min(1, (now - compactStart) / 160);
      shown = compactFrom + (target - compactFrom) * (1 - (1 - progress) ** 3);
      paint(shown);
      raf = progress < 1 ? requestAnimationFrame(step) : 0;
      if (!raf) compactStart = last = vel = 0;
      return;
    }
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    vel += (64 * (target - shown) - 15 * vel) * dt;
    shown += vel * dt;
    if (Math.abs(target - shown) < 0.02 && Math.abs(vel) < 0.02) {
      shown = target;
      vel = 0;
      paint(shown);
      raf = 0;
      last = 0;
      return;
    }
    paint(shown);
    raf = requestAnimationFrame(step);
  };
  const kick = () => {
    target = FROM + ((TO - FROM) * sumOn()) / TOTAL;
    compactStart = 0;
    if (!motionAllowed()) {
      cancelAnimationFrame(raf);
      raf = last = vel = 0;
      shown = target;
      paint(shown);
      return;
    }
    if (!raf) raf = requestAnimationFrame(step);
  };

  let running = false;
  let seq = 0;
  let snapshotAt = '';
  const renderRow = (i) => {
    sws[i].setAttribute('aria-checked', String(on[i]));
    rows[i].classList.toggle('is-on', on[i]);
  };
  const updateMeta = () => {
    const n = sumOn();
    onCount.textContent = String(n);
    if (n > 0 && !snapshotAt) snapshotAt = new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    note.textContent = snapshotAt ? `Снимок исходного состояния: сегодня, ${snapshotAt}` : 'Снимок создаётся автоматически перед первым изменением';
    if (!running) {
      const all = on.every(Boolean);
      ctaText.textContent = all ? 'Всё оптимизировано' : '⚡ Оптимизировать в 1 клик';
      cta.classList.toggle('is-done', all);
    }
  };

  // «Оптимизировать в 1 клик»: включает оставшиеся категории по очереди; повторное нажатие — заново с нуля.
  const runAll = async () => {
    if (!motionAllowed()) {
      on.forEach((_, i) => { on[i] = true; renderRow(i); });
      updateMeta();
      kick();
      return;
    }
    const my = ++seq;
    running = true;
    cta.classList.remove('is-done');
    cta.classList.add('is-pressed');
    setTimeout(() => cta.classList.remove('is-pressed'), 160);
    if (on.every(Boolean)) {
      on.forEach((_, i) => { on[i] = false; renderRow(i); });
      updateMeta();
      kick();
      await wait(motionDuration(800));
      if (my !== seq) return;
    }
    const todo = on.map((v, i) => (v ? -1 : i)).filter((i) => i >= 0);
    const total = todo.reduce((s, i) => s + W[i], 0);
    let done = 0;
    ctaText.textContent = `Применяю… 0 из ${total}`;
    for (const i of todo) {
      await wait(motionDuration(done ? 340 : 260, 120));
      if (my !== seq) return;
      on[i] = true;
      renderRow(i);
      done += W[i];
      ctaText.textContent = `Применяю… ${done} из ${total}`;
      updateMeta();
      kick();
    }
    await wait(motionDuration(420));
    if (my !== seq) return;
    running = false;
    updateMeta();
  };

  rows.forEach((li, i) => {
    li.addEventListener('click', () => {
      if (running) { seq++; running = false; }
      on[i] = !on[i];
      renderRow(i);
      updateMeta();
      kick();
    });
  });
  cta.addEventListener('click', () => { if (!running) runAll(); });

  const details = gauge.closest('details');
  paint(FROM);
  updateMeta();
  onReady(() => {
    gauge.classList.add('is-ignited');
    timer.classList.add('is-on');
  });
  // С выключенным движением демо ждёт действий пользователя.
  details?.addEventListener('toggle', () => {
    if (details.open && motionAllowed() && !running && sumOn() === 0) runAll();
  });
})();

/* =====================================================================
   Модуль: сравнение «до / после»
   ===================================================================== */
(function compare() {
  const box = $('#compare-box');
  if (!box) return;
  const range = $('.cmp-range', box);
  const number = $('[data-count-to]', box);
  const to = Number(number.dataset.countTo);
  const from = Number(number.dataset.countFrom);
  let frame = 0;

  const set = () => box.style.setProperty('--pos', range.value + '%');
  range.addEventListener('input', set);
  set();
  const finish = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    box.classList.remove('is-counting', 'is-hinting');
    number.textContent = String(to);
  };
  if (motionAllowed()) box.classList.add('is-counting');
  // Наблюдатель раскрытия запускает счётчик и ручку только один раз.
  onReveal.set(box, () => {
    if (!motionAllowed()) { finish(); return; }
    box.classList.remove('is-counting');
    box.classList.add('is-hinting');
    const started = performance.now();
    const duration = motionDuration(600);
    const step = (now) => {
      if (!motionAllowed()) { finish(); return; }
      const progress = Math.min(1, (now - started) / duration);
      number.textContent = String(Math.round(from + (to - from) * (1 - (1 - progress) ** 3)));
      frame = progress < 1 ? requestAnimationFrame(step) : 0;
    };
    number.textContent = String(from);
    frame = requestAnimationFrame(step);
  });
  range.addEventListener('pointerdown', () => box.classList.remove('is-hinting'));
  range.addEventListener('keydown', () => box.classList.remove('is-hinting'));
})();

/* =====================================================================
   Модуль: фреймтайм — только из настоящего замера (CONFIG.measurements)
   ===================================================================== */
(function frametime() {
  const m = CONFIG.measurements;
  const box = $('#frametime');
  const svg = $('#ft-chart');
  if (!box || !svg || !m || !Array.isArray(m.before) || !Array.isArray(m.after) || !m.before.length || !m.after.length) return;

  const W = 800;
  const H = 220;
  const all = m.before.concat(m.after);
  const maxV = Math.max(...all) * 1.1;
  const ns = 'http://www.w3.org/2000/svg';
  const pathOf = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${((i / (arr.length - 1)) * W).toFixed(1)},${(H - (v / maxV) * H).toFixed(1)}`).join(' ');

  for (let i = 1; i < 4; i++) {
    const ln = document.createElementNS(ns, 'line');
    ln.setAttribute('class', 'grid-ln');
    ln.setAttribute('x1', '0'); ln.setAttribute('x2', String(W));
    ln.setAttribute('y1', String((H / 4) * i)); ln.setAttribute('y2', String((H / 4) * i));
    svg.append(ln);
  }
  [['ln-before', m.before], ['ln-after', m.after]].forEach(([cls, arr]) => {
    const p = document.createElementNS(ns, 'path');
    p.setAttribute('class', cls);
    p.setAttribute('d', pathOf(arr));
    svg.append(p);
  });

  $('#ft-meta').textContent = [m.rig, m.method].filter(Boolean).join(' · ');
  const stats = $('#ft-stats');
  (m.stats || []).forEach((s) => {
    const row = el('div');
    row.append(el('dt', null, s.label));
    row.append(el('dd', null, `${s.before} → ${s.after}`));
    stats.append(row);
  });
  box.hidden = false;
  const pending = $('#ft-pending');
  if (pending) pending.textContent = 'Данные замера: ' + (m.rig || 'конфигурация указана выше') + '.';
})();

/* =====================================================================
   Навигация: прокрутка к заголовку, затем короткая подсветка.
   ===================================================================== */
(function sectionNavigation() {
  const root = document.scrollingElement;
  let pending = 0;
  let highlighted = null;
  function cancelArrival() {
    cancelAnimationFrame(pending);
    pending = 0;
  }
  ['wheel', 'pointerdown', 'popstate', 'hashchange', 'resize'].forEach((name) => window.addEventListener(name, cancelArrival, { passive: true }));
  window.addEventListener('keydown', (event) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) cancelArrival();
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || link.matches('.skip, [target], [download]') || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.hash.length < 2) return;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    cancelArrival();
    highlighted?.classList.remove('nav-arrival');
    const heading = $('.section-head', section);
    const scrollPadding = parseFloat(getComputedStyle(html).scrollPaddingTop) || 0;
    const sectionPadding = heading ? parseFloat(getComputedStyle(section).paddingTop) || 0 : 0;
    const start = window.scrollY;
    const target = () => clamp(section.getBoundingClientRect().top + window.scrollY + sectionPadding - scrollPadding,
      0, root.scrollHeight - root.clientHeight);
    if (location.hash !== link.hash) history.pushState(null, '', link.hash);

    const arrive = () => {
      pending = 0;
      if (event.detail === 0) {
        const destination = $('h2', heading || section) || $('h1', section) || section;
        if (!destination.hasAttribute('tabindex')) destination.tabIndex = -1;
        destination.focus({ preventScroll: true });
      }
      if (!heading || !motionAllowed()) return;
      highlighted = heading;
      heading.classList.add('nav-arrival');
    };

    const distance = Math.abs(target() - start);
    if (!decorativeMotion() || distance < 2) {
      window.scrollTo({ top: target(), behavior: 'instant' });
      pending = requestAnimationFrame(arrive);
      return;
    }
    const duration = clamp(320 + distance * .075, 340, 800);
    const started = performance.now();
    const step = (now) => {
      const progress = decorativeMotion() ? clamp((now - started) / duration, 0, 1) : 1;
      const eased = 1 - (1 - progress) ** 3;
      window.scrollTo({ top: start + (target() - start) * eased, behavior: 'instant' });
      if (progress === 1) arrive();
      else pending = requestAnimationFrame(step);
    };
    pending = requestAnimationFrame(step);
  });
})();

/* =====================================================================
   Краткая проверка конфигурации и витрина возможностей.
   ===================================================================== */
function enhanceCompatibilityChoices(inputs) {
  if (!HTMLElement.prototype.showPopover) return;
  const menus = [];

  $$('select', inputs).forEach((select) => {
    const label = $(`label[for="${select.id}"]`, inputs);
    const trigger = el('button', 'compat-trigger');
    const value = el('span', 'compat-trigger-value');
    const popup = el('div', 'compat-popover');
    trigger.type = 'button';
    trigger.id = `${select.id}-trigger`;
    value.id = `${select.id}-value`;
    popup.id = `${select.id}-choices`;
    trigger.append(value);
    trigger.setAttribute('role', 'combobox');
    trigger.setAttribute('aria-labelledby', `${label.id} ${value.id}`);
    trigger.setAttribute('aria-controls', popup.id);
    trigger.setAttribute('aria-expanded', 'false');
    popup.setAttribute('popover', 'auto');
    popup.setAttribute('role', 'listbox');
    popup.setAttribute('aria-labelledby', label.id);

    const options = Array.from(select.options);
    const rows = options.map((option, index) => {
      const row = el('div', 'compat-option');
      row.id = `${popup.id}-${index}`;
      row.setAttribute('role', 'option');
      row.append(el('span', 'compat-option-title', option.text));
      if (option.dataset.hint) row.append(el('small', 'compat-option-hint', option.dataset.hint));
      row.addEventListener('click', () => choose(index));
      popup.append(row);
      return row;
    });
    let active = select.selectedIndex;
    let typed = '';
    let lastKey = 0;
    const open = () => popup.matches(':popover-open');

    function syncValue() {
      value.textContent = options[select.selectedIndex].text;
      rows.forEach((row, index) => row.setAttribute('aria-selected', String(index === select.selectedIndex)));
    }

    function highlight(index) {
      rows[active].removeAttribute('data-active');
      active = clamp(index, 0, rows.length - 1);
      const row = rows[active];
      row.setAttribute('data-active', '');
      trigger.setAttribute('aria-activedescendant', row.id);
      if (row.offsetTop < popup.scrollTop) popup.scrollTop = row.offsetTop;
      else if (row.offsetTop + row.offsetHeight > popup.scrollTop + popup.clientHeight) {
        popup.scrollTop = row.offsetTop + row.offsetHeight - popup.clientHeight;
      }
    }

    function show() {
      const bounds = trigger.getBoundingClientRect();
      const width = Math.min(Math.max(290, bounds.width), html.clientWidth - 20);
      const below = innerHeight - bounds.bottom - 16;
      const above = bounds.top - 16;
      const placeAbove = below < 240 && above > below;
      popup.style.width = `${width}px`;
      popup.style.left = `${clamp(bounds.left, 10, html.clientWidth - width - 10)}px`;
      popup.style.top = placeAbove ? 'auto' : `${bounds.bottom + 7}px`;
      popup.style.bottom = placeAbove ? `${innerHeight - bounds.top + 7}px` : 'auto';
      popup.style.maxHeight = `${Math.max(66, Math.min(290, placeAbove ? above : below))}px`;
      trigger.focus({ preventScroll: true });
      trigger.setAttribute('aria-expanded', 'true');
      popup.showPopover();
      highlight(select.selectedIndex);
    }

    function choose(index) {
      select.selectedIndex = index;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      popup.hidePopover();
      trigger.focus({ preventScroll: true });
    }

    trigger.addEventListener('click', () => { if (open()) popup.hidePopover(); else show(); });
    popup.addEventListener('beforetoggle', (event) => {
      if (event.newState !== 'closed') return;
      trigger.setAttribute('aria-expanded', 'false');
      trigger.removeAttribute('aria-activedescendant');
      rows[active].removeAttribute('data-active');
      typed = '';
    });
    trigger.addEventListener('keydown', (event) => {
      if (event.key === 'Tab') { if (open()) popup.hidePopover(); return; }
      if (event.key === 'Escape' && open()) {
        event.preventDefault();
        popup.hidePopover();
        return;
      }
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        if (open()) choose(active);
        else show();
        return;
      }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        if (!open()) { show(); return; }
        const index = { ArrowDown: active + 1, ArrowUp: active - 1, Home: 0, End: rows.length - 1 }[event.key];
        highlight(index);
      } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (!open()) show();
        typed = (performance.now() - lastKey < 600 ? typed : '') + event.key.toLocaleLowerCase('ru');
        lastKey = performance.now();
        const index = options.findIndex((option) => option.text.toLocaleLowerCase('ru').startsWith(typed));
        if (index >= 0) highlight(index);
      }
    });

    label.htmlFor = trigger.id;
    select.addEventListener('change', syncValue);
    syncValue();
    select.after(trigger, popup);
    select.hidden = true;
    menus.push(popup);
  });

  const closeOnMove = (event) => menus.forEach((menu) => {
    if (menu.matches(':popover-open') && !(event.target instanceof Node && menu.contains(event.target))) menu.hidePopover();
  });
  ['wheel', 'touchmove', 'resize'].forEach((name) => window.addEventListener(name, closeOnMove, { passive: true }));
}

(function compatibility() {
  const inputs = $('#compat-inputs');
  const result = $('#compat-result');
  if (!inputs || !result) return;
  const title = $('strong', result);
  const copy = $('p', result);
  enhanceCompatibilityChoices(inputs);
  const gpuDetails = {
    nvidia: 'Поддерживаемые параметры NVIDIA зависят от модели и драйвера.',
    amd: 'На Radeon доступны системная оптимизация и настройки Rust.',
    intel: 'На Intel Arc доступна диагностика. Набор параметров зависит от модели и драйвера.',
    other: 'Возможности настройки драйвера зависят от модели видеокарты.',
  };
  let transition;
  inputs.addEventListener('change', () => {
    const os = $('select[name="os"]', inputs).value;
    const cpu = $('select[name="cpu"]', inputs).value;
    const gpu = $('select[name="gpu"]', inputs).value;
    const unsupported = os === 'unsupported';
    const needsCheck = os === 'custom' || cpu === 'other' || gpu === 'other';
    result.dataset.state = unsupported ? 'unsupported' : needsCheck ? 'check' : 'ready';
    title.textContent = unsupported ? 'Linux и macOS не поддерживаются' : needsCheck ? 'Стоит уточнить конфигурацию' :
      'Конфигурация подходит';
    const notes = [];
    if (os === 'custom') notes.push('Кастомные сборки подходят, если сохранены системные службы и компоненты, нужные для выбранных функций.');
    if (cpu === 'other') notes.push('Поддерживаются AMD Ryzen и Intel. Уточните модель процессора для проверки.');
    if (!notes.length && gpu === 'nvidia') notes.push('Доступны системная оптимизация и настройки Rust.');
    copy.textContent = unsupported ? 'Rustomizator работает в Windows 10 и Windows 11 x64.' : [...notes, gpuDetails[gpu]].join(' ');
    transition?.cancel();
    if (motionAllowed() && result.animate) {
      transition = result.animate([{ opacity: .6 }, { opacity: 1 }], { duration: motionDuration(230, 160), easing: 'ease-out' });
    }
  });
})();

(function featureShowcase() {
  const section = $('#modules');
  if (!section) return;
  const tablist = $('.feature-tabs', section);
  const tabs = $$('[role="tab"]', tablist);
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));
  let selected = 0;
  let transition;
  function select(index, focus) {
    if (focus) tabs[index].focus();
    if (selected === index) return;
    transition?.cancel();
    tabs[selected].setAttribute('aria-selected', 'false');
    tabs[selected].tabIndex = -1;
    panels[selected].hidden = true;
    selected = index;
    tabs[index].setAttribute('aria-selected', 'true');
    tabs[index].tabIndex = 0;
    const panel = panels[index];
    panel.hidden = false;
    if (motionAllowed() && panel.animate) {
      const start = { opacity: .35 };
      if (decorativeMotion()) start.transform = 'translateY(6px)';
      transition = panel.animate([start, { opacity: 1, transform: 'none' }], {
        duration: motionDuration(280, 160), easing: 'cubic-bezier(.16,1,.3,1)',
      });
    }
  }
  tabs.forEach((tab, index) => tab.addEventListener('click', () => select(index, false)));
  tablist.addEventListener('keydown', (event) => {
    const next = { ArrowRight: (selected + 1) % tabs.length, ArrowLeft: (selected + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1 }[event.key];
    if (typeof next !== 'number') return;
    event.preventDefault();
    select(next, true);
  });
  const status = $('#rollback-demo-status', section);
  const action = $('#rollback-demo-action', section);
  let applied = false;
  action.addEventListener('click', () => {
    applied = !applied;
    status.textContent = applied ? 'Демо · изменение применено' : 'Демо · исходные настройки восстановлены';
    action.textContent = applied ? 'Восстановить настройки' : 'Применить пробное изменение';
  });
})();

/* =====================================================================
   Модуль: инерционная прокрутка колесом мыши
   scroll-behavior: smooth не сглаживает колесо — каждый щелчок прыгает на ~100 px. Здесь щелчок сдвигает ЦЕЛЬ, а позиция
   догоняет её по экспоненте (как в Lenis, без библиотек). Кадры запрашиваются только во время движения; шаг не зависит от
   частоты монитора. Тачпад, Ctrl/Shift+колесо и телефоны (pointer: coarse) — нативно. Сдвинули полосой или клавишами —
   анимация уступает. Тот же механизм, что в приложении (src/lib/smoothWheel.ts).
   ===================================================================== */
(function smoothWheel() {
  if (matchMedia('(pointer: coarse)').matches) return;
  const TAU = 90;
  const root = document.scrollingElement || document.documentElement;
  const motions = new Map();
  const max = (el) => Math.max(0, el.scrollHeight - el.clientHeight);
  const mouse = (e) => {
    if (e.deltaMode !== 0) return true;
    if (typeof e.wheelDeltaY === 'number' && e.wheelDeltaY !== 0) return Math.abs(e.wheelDeltaY) >= 120 && e.wheelDeltaY % 120 === 0;
    return Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY);
  };
  const scrollable = (el) => {
    if (max(el) < 1) return false;
    if (el === root) return true;
    const o = getComputedStyle(el).overflowY;
    return o === 'auto' || o === 'scroll' || o === 'overlay';
  };
  const pick = (node, dir) => {
    for (; node; node = node === root ? null : node.parentElement) {
      if (!scrollable(node)) continue;
      const target = motions.has(node) ? motions.get(node).target : node.scrollTop;
      if (dir > 0 ? target < max(node) - 0.5 : target > 0.5) return node;
    }
    return null;
  };
  const step = (el) => {
    const m = motions.get(el);
    if (!m) return;
    m.raf = 0;
    if (!el.isConnected || Math.abs(el.scrollTop - m.written) > 3) { motions.delete(el); return; }
    const t = performance.now();
    const dt = Math.min(64, Math.max(0, t - m.last));
    m.last = t;
    m.target = Math.min(Math.max(m.target, 0), max(el));
    m.pos += (m.target - m.pos) * (1 - Math.exp(-dt / TAU));
    if (Math.abs(m.target - m.pos) < 0.5) m.pos = m.target;
    el.scrollTo({ top: m.pos, behavior: 'instant' });
    m.written = el.scrollTop;
    if (m.pos === m.target) motions.delete(el);
    else m.raf = requestAnimationFrame(() => step(el));
  };
  window.addEventListener('wheel', (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !mouse(e)) return;
    const origin = e.target instanceof Element ? e.target : null;
    if (!decorativeMotion() || origin?.closest('[data-native-scroll], select, textarea')) return;
    const el = pick(origin || root, Math.sign(e.deltaY));
    if (!el) return;
    e.preventDefault();
    let m = motions.get(el);
    if (!m) { m = { target: el.scrollTop, pos: el.scrollTop, written: el.scrollTop, raf: 0, last: 0 }; motions.set(el, m); }
    const px = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * el.clientHeight : e.deltaY;
    m.target = Math.min(Math.max(m.target + px, 0), max(el));
    if (!m.raf) { m.last = performance.now(); m.raf = requestAnimationFrame(() => step(el)); }
  }, { passive: false });
})();

/* Оплату начали, а ключ ещё не показан (вернулись не по ссылке Lava, закрыли вкладку, платили в приложении банка): на любой
   странице сайта токен браузера спрашивает сервер, и как только заказ оплачен, появляется баннер с ключом и кнопкой скачивания.
   Пока оплата не подтверждена, висит плашка-ссылка на страницу скачивания. Страница download.html показывает ключ сама. */
(function orderBanner() {
  if (/download\.html$/.test(location.pathname)) return;
  const ACK = 'rz_key_ack'; // номер счёта, баннер которого закрыли
  const read = (k) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
  const waiting = () => read('rz_pending') === '1';
  let chip = null;

  const showChip = () => {
    if (chip || !waiting()) return;
    chip = document.createElement('a');
    chip.className = 'order-chip';
    chip.href = 'download.html';
    chip.textContent = 'Оплатили? Получить ключ и скачать';
    document.body.append(chip);
  };

  function showKey(d) {
    if (chip) chip.remove();
    const box = document.createElement('aside');
    box.className = 'order-win';
    box.setAttribute('role', 'status');
    const title = document.createElement('p');
    title.className = 'order-win-title';
    title.textContent = 'Оплата подтверждена! Ваш ключ:';
    const code = document.createElement('code');
    code.className = 'order-win-key';
    code.textContent = d.key;
    const row = document.createElement('div');
    row.className = 'order-win-row';
    const copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'btn btn-ghost';
    copy.textContent = 'Скопировать';
    copy.onclick = async () => {
      try { await navigator.clipboard.writeText(d.key); copy.textContent = 'Скопировано'; } catch { copy.textContent = 'Выделите ключ'; }
      setTimeout(() => { copy.textContent = 'Скопировать'; }, 2000);
    };
    const dl = document.createElement('a');
    dl.className = 'btn btn-primary';
    dl.textContent = 'Скачать';
    if (typeof d.download_url === 'string' && /^https:\/\//.test(d.download_url)) window.rzRelease.bind(dl, d.download_url);
    else dl.href = '/download.html';
    dl.rel = 'noopener noreferrer';
    const x = document.createElement('button');
    x.type = 'button';
    x.className = 'order-win-x';
    x.setAttribute('aria-label', 'Закрыть');
    x.textContent = '×';
    x.onclick = () => {
      try { localStorage.setItem(ACK, d.invoice_id); localStorage.removeItem('rz_pending'); } catch { /* ok */ }
      box.classList.remove('is-in');
      setTimeout(() => box.remove(), 300);
    };
    row.append(copy, dl);
    box.append(x, title, code, row);
    const queue = sessionQueueLink(d.plan, d.key);
    if (queue) box.append(queue);
    if (typeof d.session === 'string' && /^[0-9a-f]{32}$/.test(d.session)) box.append(telegramLink(d.session, 'order-win-tg'));
    document.body.append(box);
    requestAnimationFrame(() => box.classList.add('is-in'));
  }

  let tries = 0;
  async function poll() {
    const d = await checkSession();
    if (d && d.success && typeof d.key === 'string') {
      if (read(ACK) !== d.invoice_id) showKey(d);
      return;
    }
    // Оплата идёт: спрашиваем чаще и недолго (до ~10 минут), иначе — одна проверка на загрузку страницы.
    if (d && d.pending || waiting()) {
      showChip();
      if (++tries < 120) setTimeout(poll, 5000);
    }
  }
  poll();
})();


/* =====================================================================
   Отзывы: две бегущие ленты, видеоотзыв открывается в окне
   ===================================================================== */
(function reviews() {
  const rows = $('#rv-rows');
  const list = CONFIG.reviews || [];
  if (!rows || !list.length) return;
  const STAR = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 1.8l2.4 5.2 5.7.6-4.3 3.8 1.2 5.6L10 14.2l-5 2.8 1.2-5.6L1.9 7.6l5.7-.6z"/></svg>';
  const dlg = $('#rv-video');
  const player = dlg ? $('video', dlg) : null;

  const card = (r) => {
    const box = el('article', 'rv-card glass' + (r.video ? ' rv-has-video' : ''));
    const stars = el('div', 'rv-stars');
    stars.setAttribute('role', 'img');
    stars.setAttribute('aria-label', 'Оценка: 5 из 5');
    stars.innerHTML = STAR.repeat(5);
    box.append(stars);
    if (r.video) {
      const open = el('button', 'rv-play');
      open.type = 'button';
      open.setAttribute('aria-label', 'Смотреть видеоотзыв');
      const img = new Image();
      img.src = r.video.poster;
      img.alt = '';
      img.loading = 'lazy';
      img.decoding = 'async';
      open.append(img, el('span', 'rv-play-ico'));
      open.addEventListener('click', () => {
        if (!dlg || !player) return;
        player.src = r.video.src;
        if (!dlg.open) dlg.showModal();
        player.play().catch(() => { /* автозапуск запрещён — остаётся кнопка плеера */ });
      });
      box.append(open);
    }
    box.append(el('p', 'rv-text', r.text));
    const who = el('div', 'rv-who');
    who.append(el('b', '', r.nick), el('small', '', 'Покупатель Rustomizator'));
    box.append(who);
    return box;
  };

  // Лента = два одинаковых полукруга (translate на -50% даёт бесшовный круг); в каждом набор повторён дважды, чтобы
  // полукруг был шире экрана. Копии скрыты от скринридеров и от Tab.
  const track = (items, cls, seconds) => {
    const row = el('div', 'rv-row ' + cls);
    row.style.setProperty('--rv-dur', seconds + 's');
    const inner = el('div', 'rv-track');
    for (let copy = 0; copy < 4; copy++) {
      items.forEach((r) => {
        const c = card(r);
        if (copy > 0) { c.setAttribute('aria-hidden', 'true'); c.inert = true; }
        inner.append(c);
      });
    }
    row.append(inner);
    return row;
  };
  const first = list.filter((_, i) => i % 2 === 0);
  const second = list.filter((_, i) => i % 2 === 1);
  rows.append(track(first, 'rv-left', 60 + first.length * 5), track(second, 'rv-right', 56 + second.length * 5));

  if (dlg && player) {
    const stop = () => { player.pause(); player.removeAttribute('src'); player.load(); };
    $('.pay-x', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', stop);
  }
})();


/* Декоративные слои витрины используют исходные предохранители. */
(function storefrontMotion() {
  const desktopDecoration = () => decorativeMotion() && (forceFullMotion || !lowFx.matches && !html.classList.contains('fx-lite'));
  const desktopHover = () => motionAllowed() && finePointer;

  initBrandHat();
  initWinterSky(() => desktopDecoration() && !html.classList.contains('fx-nocanvas'));
  const nav = $('.topbar');
  const anchor = $('.topbar-anchor');
  if (nav && anchor) {
    new IntersectionObserver(([entry]) => {
      nav.classList.toggle('is-docked', entry.boundingClientRect.bottom <= 0);
    }).observe(anchor);
  }

  const hero = $('.hero');
  const light = $('.bg .hero-light');
  if (hero && light) {
    let lightFrame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    const stop = () => {
      light.classList.remove('is-lit');
      cancelAnimationFrame(lightFrame);
      lightFrame = 0;
    };
    const position = () => {
      if (!desktopDecoration()) { stop(); return; }
      x += (targetX - x) * .05;
      y += (targetY - y) * .05;
      light.style.transform = 'translate3d(' + (x - 450) + 'px,' + (y - 450) + 'px,0)';
      lightFrame = Math.hypot(targetX - x, targetY - y) > .5 ? requestAnimationFrame(position) : 0;
    };
    hero.addEventListener('pointermove', (event) => {
      if (!desktopDecoration() || event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!light.classList.contains('is-lit')) {
        x = targetX;
        y = targetY;
        light.classList.add('is-lit');
      }
      if (!lightFrame) lightFrame = requestAnimationFrame(position);
    }, {passive: true});
    hero.addEventListener('pointerleave', stop);
    lowFx.addEventListener('change', stop);
    html.addEventListener('motion-profile-change', stop);
  }

  $$('[data-spotlight]').forEach((group) => {
    let card = null;
    const reset = () => {
      card?.classList.remove('is-spotlit');
      card = null;
    };
    group.addEventListener('pointermove', (event) => {
      if (!desktopHover()) { reset(); return; }
      const target = event.target.closest('.plan, .star, .ult') || event.target.closest('.glass, .glass-strong');
      if (!target || !group.contains(target)) { reset(); return; }
      if (target !== card) {
        reset();
        card = target;
        card.classList.add('is-spotlit');
      }
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    }, {passive: true});
    group.addEventListener('pointerleave', reset);
    html.addEventListener('motion-profile-change', reset);
  });

  const ticker = $('.feature-ticker');
  if (ticker) {
    const viewport = $('.feature-ticker-window', ticker);
    const track = $('.feature-ticker-track', ticker);
    const row = $('.feature-ticker-row', ticker);
    let timer = 0;
    let step = null;
    let visible = false;

    const fit = () => {
      if (!motionAllowed() || !row.offsetWidth) return;
      const width = row.offsetWidth;
      const count = 1 + Math.ceil(viewport.clientWidth / width);
      while (track.childElementCount < count) {
        const clone = row.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.append(clone);
      }
      while (track.childElementCount > count) track.lastElementChild.remove();
      track.style.setProperty('--ticker-shift', width + 'px');
      ticker.setAttribute('data-ready', '');
    };
    const advance = () => {
      if (step || ticker.matches(':hover, :focus-within')) return;
      const distance = row.firstElementChild.getBoundingClientRect().width;
      const animation = track.animate(
        [{transform: 'translateX(0)'}, {transform: 'translateX(' + -distance + 'px)'}],
        {duration: 160, easing: 'ease-out'}
      );
      step = animation;
      animation.onfinish = () => {
        if (step !== animation) return;
        for (const copy of track.children) copy.append(copy.firstElementChild);
        step = null;
      };
    };
    const sync = () => {
      window.clearInterval(timer);
      timer = 0;
      step?.cancel();
      step = null;
      if (reducedMotion() && motionAllowed() && visible && !document.hidden) {
        timer = window.setInterval(advance, 3300);
      }
    };
    const resize = new ResizeObserver(fit);
    resize.observe(row);
    resize.observe(viewport);
    html.addEventListener('motion-profile-change', () => { fit(); sync(); });
    document.addEventListener('visibilitychange', sync);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      ticker.toggleAttribute('data-idle', !visible);
      sync();
    }).observe(ticker);
  }

  // При нехватке кадров отключаем дорогой декор, сохраняя стекло и реакции интерфейса.
  onReady(() => setTimeout(() => {
    if (forceFullMotion || !desktopDecoration()) return;
    let previous = 0;
    let resets = 0;
    const frames = [];
    const sample = (now) => {
      if (!desktopDecoration() || resets >= 3) return;
      if (previous && !document.hidden) {
        const elapsed = now - previous;
        if (elapsed < 250) frames.push(elapsed);
        else frames.length = 0;
      }
      previous = now;
      if (frames.length === 90) {
        const median = frames.slice().sort((a, b) => a - b)[45];
        if (frames.filter((ms) => ms > Math.max(20, median * 1.7)).length >= 6) {
          html.classList.add('fx-lite');
          return;
        }
        frames.length = 0;
        resets++;
      }
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);
  }, 3000));
})();
function initBrandHat() {
  const hit = $('.brand-hat');
  if (!hit) return;
  const cloth = $('.brand-hat-cloth', hit);
  const fold = $('.brand-hat-fold', hit);
  const pom = $('.brand-hat-pom', hit);

  // The brim is fixed. The crown, tip and pom move on progressively softer springs.
  const crown = { x: 0, y: 0, vx: 0, vy: 0 };
  const tip = { x: 0, y: 0, vx: 0, vy: 0 };
  const bob = { x: 0, y: 0, vx: 0, vy: 0 };
  const points = [crown, tip, bob];
  const restCloth = cloth.getAttribute('d');
  const restFold = fold.getAttribute('d');
  const rightCloth = pathPoints(restCloth);
  const rightFold = pathPoints(restFold);
  // Matching Bézier controls let the tip go up and over without collapsing the crown.
  const uprightCloth = [[10, 26], [12, 20], [15, 12], [18, 8], [20, 5], [21, 4], [23, 4],
    [24, 3], [25, 3], [26, 4], [28, 4], [29, 6], [30, 9], [32, 12], [33, 17], [34, 20],
    [35, 23], [36, 25], [38, 26]];
  const uprightFold = [[14, 23], [15, 18], [18, 10], [21, 7], [22, 6], [23, 5], [24, 5]];
  const leftCloth = [...rightCloth].reverse().map(([x, y]) => [48 - x, y]);
  const leftFold = rightFold.map(([x, y]) => [48 - x, y]);

  let frame = 0, lastTime = 0;
  let lastX = 0, lastY = 0, targetX = 0, targetY = 0;
  let pointer = null, lastMove = 0, releaseAt = 0;

  function rest() {
    frame = lastTime = releaseAt = 0;
    for (const point of points) point.x = point.y = point.vx = point.vy = 0;
    cloth.setAttribute('d', restCloth);
    fold.setAttribute('d', restFold);
    pom.removeAttribute('transform');
  }

  function reset() {
    cancelAnimationFrame(frame);
    targetX = targetY = 0;
    pointer = null;
    rest();
  }

  function integrate(point, x, y, stiffness, damping, dt) {
    point.vx += ((x - point.x) * stiffness - damping * point.vx) * dt;
    point.vy += ((y - point.y) * stiffness - damping * point.vy) * dt;
    point.x += point.vx * dt;
    point.y += point.vy * dt;
  }

  function pathPoints(path) {
    const values = path.match(/-?[0-9.]+/g).map(Number);
    return Array.from({ length: values.length / 2 }, (_, index) =>
      [values[index * 2], values[index * 2 + 1]]);
  }

  function paint() {
    const flip = clamp(-tip.x / 19, 0, 1);
    const rising = flip < .5;
    const blend = rising ? flip * 2 : (flip - .5) * 2;
    const shiftX = clamp(crown.x * .16 + Math.max(tip.x, 0) * .46, -3, 7);
    const shiftY = clamp(tip.y * .64 + crown.y * .24, -4, 4);

    function trace(from, to) {
      return from.map(([x, y], i) => {
        const [endX, endY] = to[i];
        const py = y + (endY - y) * blend;
        const weight = clamp((26 - py) / 16, 0, 1);
        const command = i === 0 ? 'M' : i % 3 === 1 ? 'C' : '';
        return command + (x + (endX - x) * blend + shiftX * weight).toFixed(2) + ' '
          + (py + shiftY * weight).toFixed(2);
      }).join(' ');
    }

    cloth.setAttribute('d', trace(rising ? rightCloth : uprightCloth, rising ? uprightCloth : leftCloth) + 'Z');
    fold.setAttribute('d', trace(rising ? rightFold : uprightFold, rising ? uprightFold : leftFold));

    const pomX = -33.6 * flip + shiftX + clamp((bob.x - tip.x) * .44, -3, 3);
    const pomY = -14.5 * (1 - Math.abs(2 * flip - 1)) + shiftY + clamp(bob.y - tip.y, -2, 2);
    pom.setAttribute('transform', `translate(${pomX.toFixed(2)} ${pomY.toFixed(2)})`);
  }

  function tick(now) {
    const dt = lastTime ? Math.min((now - lastTime) / 1000, .032) : 1 / 60;
    lastTime = now;
    if (releaseAt && now >= releaseAt) {
      releaseAt = 0;
      targetX = targetY = 0;
    }
    const steps = Math.ceil(dt * 120) || 1;
    const step = dt / steps;
    for (let i = 0; i < steps; i++) {
      integrate(crown, targetX * .53, targetY * .48, 150, 18, step);
      integrate(tip, crown.x + targetX * .55, crown.y + targetY * .52, 100, 12, step);
      integrate(bob, tip.x, tip.y, 78, 10, step);
    }

    const still = !releaseAt && points.every(({ x, y, vx, vy }) => Math.hypot(vx, vy) < .15 &&
      (pointer !== null || Math.hypot(x, y) < .04));
    if (still && pointer === null) {
      rest();
      return;
    }
    paint();
    frame = still ? 0 : requestAnimationFrame(tick);
    if (still) lastTime = 0;
  }

  function wake() {
    if (!frame) frame = requestAnimationFrame(tick);
  }

  function start(event) {
    if (!decorativeMotion() || !event.isPrimary) return;
    const bounds = hit.getBoundingClientRect();
    const direction = event.clientX <= bounds.left + bounds.width / 2 ? 1 : -1;
    pointer = event.pointerId;
    lastMove = releaseAt = 0;
    lastX = event.clientX;
    lastY = event.clientY;
    targetX = direction * (event.pointerType === 'touch' ? 10 : 6);
    targetY = 0;
    crown.vx = clamp(crown.vx + direction * 24, -70, 70);
    tip.vx = clamp(tip.vx + direction * 70, -160, 160);
    wake();
  }

  function move(event) {
    if (event.pointerId !== pointer) return;
    const dx = event.clientX - lastX;
    const dy = event.clientY - lastY;
    if (!dx && !dy) return;
    const bounds = hit.getBoundingClientRect();
    lastX = event.clientX;
    lastY = event.clientY;
    const lever = lastX - bounds.left - bounds.width / 2;
    targetX = clamp(lever * (lever < 0 ? 1.25 : .72) + dx * .32, -23, 12);
    targetY = clamp((lastY - bounds.top - bounds.height / 2) * .47, -5, 5);
    tip.vx = clamp(tip.vx + dx * 6, -160, 160);
    lastMove = performance.now();
    tip.vy = clamp(tip.vy + dy * 2.5, -50, 50);
    wake();
  }

  function release(event) {
    if (event.pointerId !== pointer) return;
    pointer = null;
    const now = performance.now();
    // A quick swipe can finish carrying the tip over even after leaving the hit area.
    if (lastMove && now - lastMove < 95) releaseAt = now + 190;
    else targetX = targetY = 0;
    wake();
  }

  hit.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch') start(event);
  });
  hit.addEventListener('pointerdown', start);
  hit.addEventListener('pointermove', move);
  hit.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'touch') move(event);
    release(event);
  });
  hit.addEventListener('pointerup', release);
  hit.addEventListener('pointercancel', release);
  hit.addEventListener('click', (event) => event.preventDefault());
  html.addEventListener('motion-profile-change', reset);
  document.addEventListener('visibilitychange', () => { if (document.hidden) reset(); });
}

function initWinterSky(enabled) {
  const canvas = $('.winter-sky');
  const context = canvas?.getContext('2d');
  if (!context) return;

  const shades = ['#9bbde8', '#c4e7fb', '#e8f7ff'];
  const flakeShape = new Path2D('M0 -3V3M-2.6 -1.5l5.2 3M-2.6 1.5l5.2 -3');
  const pointer = { x: -1000, y: -1000 };
  let flakes = [];
  let width = 0, height = 0, frame = 0, previous = 0, elapsed = 0;
  let auroraVisible = true;

  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1 : 1.5);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    flakes = Array.from({ length: clamp(Math.round(width * height / 14500), 32, 108) }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      phase: Math.random() * Math.PI * 2,
      speed: 13 + Math.random() * 43,
      size: .65 + Math.random() * 1.1,
      shade: index % shades.length,
      crystal: index % 8 === 0,
    }));
  };

  const aurora = () => {
    const spacing = width < 768 ? 12 : 10;
    const horizon = Math.min(height * .47, 415);
    context.fillStyle = '#86c9ff';
    for (let x = spacing; x < width; x += spacing) {
      const u = x / width;
      const edgeFade = Math.sin(Math.PI * u) ** .65;
      for (let band = 0; band < 2; band++) {
        const ribbon = horizon * (.39 + band * .42)
          + Math.sin(u * 7.6 - elapsed * .31 + band * 2.3) * horizon * .19
          + Math.sin(u * 15 + elapsed * .23) * horizon * .08;
        const row = Math.round(ribbon / spacing);
        const sheen = .45 + .55 * Math.sin(u * 4 - elapsed * .52 + band) ** 2;
        for (let offset = -5; offset <= 5; offset++) {
          const distance = Math.abs((row + offset) * spacing - ribbon) / (spacing * 5.5);
          context.globalAlpha = Math.max(0, 1 - distance) ** 2 * edgeFade * sheen * .27;
          const size = 1 + (1 - Math.min(distance, 1)) * .45;
          context.fillRect(x, (row + offset) * spacing, size, size);
        }
      }
    }
  };

  const paint = (now) => {
    if (!enabled() || document.hidden || !canvas.clientWidth) { sync(); return; }
    const dt = previous ? Math.min((now - previous) / 1000, .048) : 0;
    previous = now;
    elapsed += dt;
    context.clearRect(0, 0, width, height);
    if (auroraVisible) aurora();
    for (const flake of flakes) {
      const dx = flake.x - pointer.x;
      const dy = flake.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      const gust = Math.max(0, 1 - distance / 140) ** 2;
      flake.x += (Math.sin(elapsed * .9 + flake.phase) * 13 + 5 + dx / Math.max(distance, 1) * 125 * gust) * dt;
      flake.y += (flake.speed + dy / Math.max(distance, 1) * 100 * gust) * dt;
      if (flake.y > height + 8) { flake.y = -8; flake.x = Math.random() * width; }
      if (flake.x < -8) flake.x = width + 8;
      if (flake.x > width + 8) flake.x = -8;
      const color = shades[flake.shade];
      context.globalAlpha = Math.min(.95, .18 + flake.size * .25 + gust * .45);
      if (flake.crystal) {
        context.save();
        context.translate(flake.x, flake.y);
        context.rotate(flake.phase + elapsed * .22);
        context.scale(flake.size, flake.size);
        context.lineWidth = .65;
        context.strokeStyle = color;
        context.stroke(flakeShape);
        context.restore();
      } else {
        context.fillStyle = color;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalAlpha = 1;
    frame = requestAnimationFrame(paint);
  };

  function sync() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    if (enabled() && !document.hidden && canvas.clientWidth) {
      if (width !== canvas.clientWidth || height !== canvas.clientHeight) resize();
      frame = requestAnimationFrame(paint);
    } else {
      context.clearRect(0, 0, width, height);
    }
  }

  document.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  }, { passive: true });
  html.addEventListener('pointerleave', () => { pointer.x = pointer.y = -1000; });
  html.addEventListener('motion-profile-change', sync);
  document.addEventListener('visibilitychange', sync);
  lowFx.addEventListener('change', sync);
  new ResizeObserver(sync).observe(canvas);
  const hero = $('.hero');
  if (hero) new IntersectionObserver(([entry]) => { auroraVisible = entry.isIntersecting; }).observe(hero);
  sync();
}
