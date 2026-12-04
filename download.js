/* Страница выдачи ключа и файла.
   1) После оплаты Lava возвращает сюда (?session=…, выдан воркером при создании счёта): страница опрашивает сервер и, как только
      оплата подтверждена, крупно показывает ключ. Почта и номер заказа не нужны; сессия запоминается в localStorage, поэтому ключ
      можно открыть снова даже без ссылки.
   2) Запасной ручной ввод: лицензионный ключ — для тех, кто уже покупал.
   Ссылка на файл приходит только от сервера и только за действующий ключ/заказ. Адрес сервера лицензий — константа API ниже. */
(function download() {
  const form = document.getElementById('dl-form');
  if (!form) return;
  const input = document.getElementById('dl-key');
  const submit = document.getElementById('dl-submit');
  const status = document.getElementById('dl-status');
  const ok = document.getElementById('dl-ok');
  const link = document.getElementById('dl-link');
  const $ = (id) => document.getElementById(id);
  const buy = { box: $('dl-buy'), wait: $('dl-wait'), title: $('dl-wait-title'), hint: $('dl-wait-hint'), reveal: $('dl-reveal'), key: $('dl-big-key'), copy: $('dl-big-copy'), link: $('dl-big-link'), tg: $('dl-big-tg'), tgHint: $('dl-big-tg-hint'), manual: $('dl-manual') };
  const SESSION_RE = /^[0-9a-f]{32}$/;
  const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  const STORE = 'rz_session';
  const rec = { box: $('dl-recover'), form: $('dl-recover-form'), input: $('dl-recover-input'), submit: $('dl-recover-submit'), status: $('dl-recover-status') };
  const readStored = (name = STORE) => { try { return localStorage.getItem(name) || ''; } catch { return ''; } };
  const PENDING = 'rz_pending'; // ставится при создании счёта, снимается, когда ключ показан: по нему страницы сайта зовут за ключом
  const isPending = () => { try { return localStorage.getItem(PENDING) === '1'; } catch { return false; } };
  const clearPending = () => { try { localStorage.removeItem(PENDING); } catch { /* ok */ } };

  // Ключ проявляется по символам (дефисы — акцентным цветом); текст сохраняется целиком для копирования и скринридеров.
  let buyShown = false;
  function showKey(key, url, session, plan) {
    buyShown = true;
    buy.reveal.querySelector('.queue-invite')?.remove();
    const invite = sessionQueueLink(plan, key);
    if (invite) buy.reveal.append(invite);
    // Ссылка в бота с токеном заказа: по ней бот привязывает чат и присылает ключ, файл и инструкцию.
    const hasSession = SESSION_RE.test(session || '');
    if (buy.tg) {
      buy.tg.hidden = !hasSession;
      if (hasSession) buy.tg.href = 'https://t.me/Rustomizator_bot?start=o_' + session;
    }
    if (buy.tgHint) buy.tgHint.hidden = !hasSession;
    buy.key.textContent = '';
    buy.key.setAttribute('aria-label', 'Лицензионный ключ: ' + key);
    Array.from(key).forEach((ch, i) => {
      const s = document.createElement('span');
      s.className = 'ch' + (ch === '-' ? ' sep' : '');
      s.style.setProperty('--i', i);
      s.textContent = ch;
      s.setAttribute('aria-hidden', 'true');
      buy.key.append(s);
    });
    clearPending();
    buy.wait.hidden = true;
    buy.reveal.hidden = false;
    buy.box.hidden = false;
    buy.manual.hidden = true;
    if (typeof url === 'string' && /^https:\/\//.test(url)) window.rzRelease.bind(buy.link, url);
    buy.copy.onclick = async () => {
      try {
        await navigator.clipboard.writeText(key);
        buy.copy.textContent = 'Скопировано';
        setTimeout(() => { buy.copy.textContent = 'Скопировать ключ'; }, 2000);
      } catch {
        const r = document.createRange();
        r.selectNodeContents(buy.key);
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        buy.copy.textContent = 'Выделено — нажмите Ctrl+C';
      }
    };
  }

  const WAIT = {
    pending: ['Ждём подтверждение оплаты…', 'Обычно это занимает несколько секунд. Не закрывайте страницу.', ''],
    failed: ['Платёж пока не подтверждён', 'Если вы оплатили, подождите минуту: страница обновится сама. Если платёж не прошёл — вернитесь к тарифам и повторите.', 'warn'],
    slow: ['Подтверждение занимает дольше обычного', 'Страница продолжает проверять. Её адрес сохранён — можно закрыть и вернуться позже. Если ключа нет больше часа, напишите в поддержку.', 'warn'],
    offline: ['Нет связи с сервером', 'Проверяем снова. Ваш заказ сохранён — ничего повторно оплачивать не нужно.', 'error'],
  };
  function waiting(kind) {
    const [title, hint, tone] = WAIT[kind] || WAIT.pending;
    buy.title.textContent = title;
    buy.hint.textContent = hint;
    buy.wait.dataset.kind = tone;
    buy.wait.hidden = false;
    buy.reveal.hidden = true;
    buy.box.hidden = false;
  }

  // ref — { session } (токен страницы) или { invoice_id } (номер счёта Lava): для номера счёта требуется доказательство владения заказом.
  async function fetchStatus(ref) {
    const res = await window.rzRelease.lookup('/api/order-status', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...ref, client_token: readStored('rustomizator_client_token') }), cache: 'no-store' });
    return res.json();
  }

  // Поиск по почте покупки (прямая покупка в Lava, вернулись не на сайт): сервер сверяет оплаченные счета этой почты.
  async function recoverByMail(email, code) {
    const res = await window.rzRelease.lookup('/api/recover', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, code }), cache: 'no-store' });
    return res.json();
  }

  // Опрос: первые 60 с — каждые 2 с, дальше реже; после 3 минут показываем «дольше обычного», но не прекращаем.
  async function followSession(ref, { patient }) {
    const started = Date.now();
    waiting('pending');
    for (;;) {
      let data = null;
      try { data = await fetchStatus(ref); } catch { data = null; }
      if (data && data.status === 'paid' && typeof data.key === 'string' && data.key) {
        // Токен страницы запоминаем (если сервер его вернул): ключ откроется снова даже без ссылки.
        try { localStorage.setItem(STORE, SESSION_RE.test(data.session || '') ? data.session : (ref.session || '')); } catch { /* ok */ }
        if (rec.box) rec.box.hidden = true;
        showKey(data.key, data.download_url, SESSION_RE.test(data.session || '') ? data.session : ref.session, data.plan);
        return true;
      }
      if (!patient) return false; // ссылка не из письма/возврата: один взгляд, без ожидания
      if (!data) waiting('offline');
      else if (['not_found','refunded'].includes(data.status)) { buy.box.hidden = true; return false; }
      else if (data.status === 'failed') waiting('failed');
      else waiting(Date.now() - started > 180000 ? 'slow' : 'pending');
      const age = Date.now() - started;
      await new Promise((r) => setTimeout(r, age < 60000 ? 2000 : age < 300000 ? 4000 : 10000));
    }
  }

  // Формат ключа — RUST-XXXX-XXXX-XXXX (см. генератор ключей на сервере).
  const KEY_RE = /^RUST-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i;

  const NOT_FOUND = 'Ключ не найден. Проверьте правильность ввода из чека Lava.top';
  const MESSAGES = {
    expired: 'Срок действия ключа истёк. Напишите в поддержку — контакт указан в сообщении после оплаты.',
    rate_limited: 'Слишком много попыток. Подождите несколько минут и повторите.',
    unavailable: 'Выдача файла временно недоступна. Напишите в поддержку — контакт указан в сообщении после оплаты.',
    order_not_found: 'Заказ не найден. Если вы только что оплатили — подождите минуту (сервер ещё обрабатывает платёж) и повторите.',
  };

  const show = (text, kind) => {
    status.textContent = text;
    status.dataset.kind = kind || '';
    status.hidden = !text;
  };
  const busy = (on) => {
    submit.disabled = on;
    submit.textContent = on ? 'Проверяем…' : 'Проверить и скачать';
    input.readOnly = on;
  };
  const reset = () => {
    ok.hidden = true;
    link.removeAttribute('href');
  };

  async function checkAndDownload(raw) {
    reset();
    // Пробелы и переносы строк из письма вырезаем: ключ их не содержит.
    const value = raw.replace(/\s+/g, '');
    if (!KEY_RE.test(value)) { show('Введите лицензионный ключ.', 'error'); input.focus(); return; }
    show('Проверяем…', 'info');
    busy(true);
    try {
      const payload = { key: value.toUpperCase() };
      const res = await window.rzRelease.lookup('/api/download-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        cache: 'no-store',
      });
      const data = await res.json().catch(() => null);
      const url = data && data.valid === true ? data.download_url : '';
      if (typeof url === 'string' && /^https:\/\//.test(url)) {
        show('', '');
        window.rzRelease.bind(link, url);
        ok.hidden = false;
        link.click();
      } else if (data && MESSAGES[data.code]) {
        show(MESSAGES[data.code], 'error');
      } else if (data && data.valid === false && (data.code === 'invalid_key' || data.code === 'order_not_found')) {
        show(data.code === 'order_not_found' ? MESSAGES.order_not_found : NOT_FOUND, 'error');
      } else {
        // Любой другой ответ (сервер не обновлён, сбой) — не «не найдено»: покупатель с верным ключом не должен так решить.
        show('Не удалось проверить: сервер проверки сейчас недоступен. Повторите через несколько минут.', 'error');
      }
    } catch {
      show('Не удалось связаться с сервером. Проверьте соединение и повторите.', 'error');
    } finally {
      busy(false);
    }
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    checkAndDownload(input.value);
  });

  // Правка поля после ответа сбрасывает прежний результат — ссылка и ключ не должны висеть под другим вводом.
  input.addEventListener('input', () => { reset(); if (status.dataset.kind === 'error') show('', ''); });

  // Что Lava допишет при возврате, заранее неизвестно (`?session=…`, `&invoiceId=…&status=…`, склеенные через второй `?`), поэтому
  // разбираем адрес «как есть»: токен страницы и номер счёта ищутся и по именам параметров, и по виду значения в любом месте.
  const params = new URLSearchParams(location.search);
  const raw = decodeURIComponent(location.search + location.hash);
  const pick = (names) => names.map((n) => params.get(n)).find(Boolean) || '';
  const find = (text, re) => (text.match(re) || [])[0] || '';
  const SESSION_ANY = /(?<![0-9a-f])[0-9a-f]{32}(?![0-9a-f])/i;
  const UUID_ANY = /[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/i;
  const sessionFromUrl = find(pick(['session']), SESSION_ANY) || find(raw, SESSION_ANY);
  const invoiceFromUrl = find(pick(['invoiceId', 'invoice_id', 'order_id', 'order', 'contractId']), UUID_ANY) || find(raw, UUID_ANY);

  if (SESSION_RE.test(sessionFromUrl.toLowerCase()) || UUID_RE.test(invoiceFromUrl)) {
    // Возврат после оплаты: ручной ввод прячем — ключ придёт сам; не получилось — показываем ручной ввод и восстановление.
    const ref = SESSION_RE.test(sessionFromUrl.toLowerCase()) ? { session: sessionFromUrl.toLowerCase() } : { invoice_id: invoiceFromUrl.toLowerCase(), session: readStored() };
    buy.manual.hidden = true;
    followSession(ref, { patient: true }).then((ok) => { if (!ok) buy.manual.hidden = false; });
  } else {
    // Без ссылки: ключ ищется по токену браузера (его создаёт сайт до оплаты) и показывается сам; иначе — запомненная покупка или форма.
    const stored = readStored();
    if (typeof window.rzCheckSession === 'function') {
      window.rzCheckSession().then((d) => {
        if (d && d.success && typeof d.key === 'string' && !buyShown) {
          if (rec.box) rec.box.hidden = true;
          showKey(d.key, d.download_url, d.session, d.plan);
        }
      });
    }
    // Покупка начата в этом браузере и ключ ещё не показан — ждём терпеливо (оплата могла пройти в приложении банка), иначе один взгляд.
    if (SESSION_RE.test(stored)) {
      const patient = isPending();
      if (patient) buy.manual.hidden = true;
      followSession({ session: stored }, { patient }).then((ok) => { if (!ok) buy.manual.hidden = false; });
    }

  }

  // Ручное восстановление: «Не отобразился ключ?» — номер счёта из чека Lava (UUID).
  if (rec.form) {
    const say = (text, kind) => { rec.status.textContent = text; rec.status.dataset.kind = kind || ''; rec.status.hidden = !text; };
    const code = $('dl-recover-code');
    const codeLabel = $('dl-code-label');
    rec.input.addEventListener('input', () => { codeLabel.hidden = true; code.value = ''; rec.submit.textContent = 'Найти ключ'; });
    rec.form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const value = rec.input.value.replace(/\s+/g, '').toLowerCase();
      const byMail = value.includes('@');
      if (!byMail && !UUID_RE.test(value)) { say('Введите почту, с которой платили, или номер счёта из чека Lava (вида 9ce5bb91-7ece-498a-9b18-8fa8c245fb4f).', 'error'); rec.input.focus(); return; }
      say('Ищем заказ…', 'info');
      rec.submit.disabled = true;
      try {
        const data = byMail ? await recoverByMail(value, codeLabel.hidden || !code.value.trim() ? undefined : code.value.trim()) : await fetchStatus({ invoice_id: value, session: readStored() });
        if (data && data.status === 'paid' && data.key) {
          try { localStorage.setItem(STORE, SESSION_RE.test(data.session || '') ? data.session : ''); } catch { /* ok */ }
          say('', '');
          rec.box.hidden = true;
          showKey(data.key, data.download_url, data.session, data.plan);
        } else if (data && (data.status === 'pending' || data.status === 'failed')) {
          say('Заказ найден, но оплата ещё не подтверждена. Подождите минуту и нажмите «Найти ключ» снова.', 'error');
        } else if (data?.status === 'use_support') {
          say('Откройте страницу в том браузере, где оформляли заказ, или нажмите «Написать в поддержку» ниже.', 'info');
        } else if (data?.status === 'check_email') {
          codeLabel.hidden = false;
          code.focus();
          rec.submit.textContent = 'Проверить код';
          say('Введите код из письма в течение 10 минут. Если письмо не пришло, откройте страницу в браузере покупки или обратитесь в поддержку.', 'info');
        } else if (data?.status === 'invalid_code') {
          say('Неверный или истёкший код. Для нового запроса подождите 10 минут.', 'error');
        } else if (data && data.status === 'bad_email') {
          say('Это не похоже на почту. Проверьте адрес.', 'error');
        } else if (data && data.status === 'rate_limited') {
          say('Слишком много попыток. Подождите несколько минут.', 'error');
        } else if (data && data.status === 'not_found') {
          say(byMail ? 'Оплаченных покупок на эту почту не найдено. Проверьте адрес или введите номер счёта из чека Lava, либо напишите в поддержку.' : 'Откройте заказ в браузере покупки или подтвердите почту из чека.', 'error');
        } else {
          say('Сервер не ответил. Повторите через минуту.', 'error');
        }
      } catch {
        say('Не удалось связаться с сервером. Проверьте соединение и повторите.', 'error');
      } finally {
        rec.submit.disabled = false;
      }
    });
  }
})();
