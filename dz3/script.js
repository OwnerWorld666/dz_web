window.onload = function () {
  const byId = id => document.getElementById(id);
  const messages = byId('messages');
  const input = byId('text');
  const status = byId('status');
  const topics = [
    [/расписан|пары|парах|заняти/, ['В моём примере первая пара в 09:30, а семинар в 11:10.', 'После математики у меня программирование. Загляни в таблицу ниже!','В 14:00 я обычно сажусь за проект. А ты когда предпочитаешь заниматься?']],
    [/карт|адрес|метро|корпус|кампус|вшэ|вышк/, ['На карте отмечен корпус ВШЭ на Покровском бульваре, 11.', 'Я отметил Вышку на карте. Нажми «К корпусу», чтобы вернуться к метке.', 'Можно дойти от «Китай-города» до Покровского бульвара, 11.']],
    [/проект|код|сайт|javascript|html|css|программир/, ['Недавно добавил на сайт карту. А что ты хочешь сделать?', 'Мне нравится писать на JavaScript. Сейчас разбираюсь, как браузер записывает звук.', 'Сначала я сверстал страницу, потом занялся стилями. А теперь вот общаемся в чате!']],
    [/уч[её]б|учиш|учус|математ|лекци|семинар/, ['Учусь в ВШЭ. Больше всего люблю математику и программирование.', 'Обычно после лекции решаю пару задач без подсказок. Так сразу видно, что я упустил.','Мне нравится анализ данных. Интересно проверять догадки на реальных примерах.']],
    [/как дела|как ты/, ['Хорошо! Только что закончил задачу. Как твои дела?', 'Неплохо, собираюсь на прогулку после пар. А ты?']],
    [/привет|здравств|добрый день|хай/, ['Привет! Как проходит твой день?', 'Здравствуй! О чём поболтаем?', 'Привет! Ты тоже учишься в Вышке?']],
    [/спасибо|благодар/, ['Пожалуйста!', 'Всегда рад помочь!']],
    [/пока|до свидания/, ['До встречи!', 'Пока! Удачи с учёбой!']]
  ];
  let previous = '';
  function bubble(content, mine) {
    const item = document.createElement('div');
    item.className = mine ? 'bubble mine' : 'bubble';
    item.append(content);
    messages.append(item);
    messages.scrollTop = messages.scrollHeight;
  }
  function reply(options) {
    const choices = options.filter(answer => answer !== previous);
    const answer = choices[Math.floor(Math.random() * choices.length)];
    previous = answer;
    setTimeout(() => bubble(answer, false), 450);
  }
  function send(text) {
    const clean = text.trim();
    if (!clean) return;
    bubble(clean, true);
    const match = topics.find(([pattern]) => pattern.test(clean.toLowerCase()));
    reply(match ? match[1] : ['Можешь уточнить вопрос? Я знаю про учёбу, карту и проекты.', 'Пока не знаю, что ответить. Спроси про расписание или ВШЭ!']);
  }
  byId('send').disabled = false;
  byId('composer').addEventListener('submit', event => {
    event.preventDefault();
    send(input.value);
    input.value = '';
    input.focus();
  });
  document.querySelectorAll('.suggestions button').forEach(button => {
    button.addEventListener('click', () => send(button.textContent));
  });

  const record = byId('record');
  const preview = byId('preview');
  const voice = byId('voice');
  const stop = byId('stop');
  const post = byId('post');
  let current = null;
  function release(session) {
    clearInterval(session.timer);
    session.stream?.getTracks().forEach(track => track.stop());
  }
  function resetVoice(message = '') {
    const session = current;
    current = null;
    if (session?.recorder?.state === 'recording') session.recorder.stop();
    if (session) release(session);
    preview.pause();
    preview.removeAttribute('src');
    if (session?.url) URL.revokeObjectURL(session.url);
    voice.hidden = true;
    record.disabled = false;
    status.textContent = message;
  }
  function finish() {
    if (current?.recorder?.state !== 'recording') return;
    current.recorder.stop();
    release(current);
    stop.disabled = true;
    status.textContent = 'Готовлю запись…';
  }
  record.addEventListener('click', async () => {
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
      status.textContent = 'Запись недоступна. Открой сайт по HTTPS в браузере с поддержкой микрофона.';
      return;
    }
    const session = {};
    current = session;
    record.disabled = true;
    voice.hidden = false;
    preview.hidden = post.hidden = stop.hidden = true;
    status.textContent = 'Ожидаю разрешения на доступ к микрофону…';
    try {
      session.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (current !== session) return release(session);
      const recorder = new MediaRecorder(session.stream);
      session.recorder = recorder;
      const parts = [];
      recorder.ondataavailable = event => {
        if (event.data.size) parts.push(event.data);
      };
      recorder.onerror = () => {
        if (current === session) resetVoice('Ошибка записи. Попробуй ещё раз.');
      };
      recorder.onstop = () => {
        release(session);
        if (current !== session) return;
        if (!parts.length) return resetVoice('Запись пустая. Попробуй ещё раз.');
        const clip = new Blob(parts, { type: parts[0].type || recorder.mimeType });
        session.url = URL.createObjectURL(clip);
        preview.src = session.url;
        stop.hidden = true;
        preview.hidden = post.hidden = false;
        status.textContent = 'Можно прослушать запись перед отправкой.';
      };
      recorder.start();
      stop.hidden = stop.disabled = false;
      const start = Date.now();
      status.textContent = 'Идёт запись · 0 с';
      session.timer = setInterval(() => {
        const seconds = Math.floor((Date.now() - start) / 1000);
        status.textContent = `Идёт запись · ${seconds} с`;
        if (seconds >= 60) finish();
      }, 1000);
    } catch (error) {
      if (current === session) resetVoice(error.name === 'NotAllowedError' ? 'Разреши доступ к микрофону в браузере и попробуй снова.' : 'Не удалось включить микрофон. Проверь устройство и попробуй снова.');
    }
  });
  stop.addEventListener('click', finish);
  byId('cancel').addEventListener('click', () => resetVoice());
  window.addEventListener('pagehide', () => resetVoice());
  post.addEventListener('click', () => {
    if (!current?.url) return;
    const player = document.createElement('audio');
    player.controls = true;
    player.src = current.url;
    player.setAttribute('aria-label', 'Моё голосовое сообщение');
    current.url = null;
    bubble(player, true);
    resetVoice();
    reply(['Голосовое появилось в чате. Его можно прослушать здесь.', 'Запись готова! Если хочешь задать вопрос, напиши его текстом.']);
  });

  const center = byId('center');
  if (!window.ol) {
    center.hidden = byId('map').hidden = true;
    byId('map-error').hidden = false;
    return;
  }
  const campus = ol.proj.fromLonLat([37.6486, 55.7536]);
  const view = new ol.View({ center: campus, zoom: 16, maxZoom: 19 });
  const tiles = new ol.source.OSM();
  tiles.on('tileloaderror', () => { byId('map-error').hidden = false; });
  const map = new ol.Map({ target: 'map', layers: [new ol.layer.Tile({ source: tiles })], view });
  const pin = document.createElement('button');
  pin.className = 'pin';
  pin.textContent = 'НИУ ВШЭ';
  pin.title = 'Приблизить корпус';
  map.addOverlay(new ol.Overlay({ element: pin, position: campus, positioning: 'bottom-center' }));
  pin.addEventListener('click', () => view.animate({ center: campus, zoom: 18, duration: 350 }));
  center.addEventListener('click', () => view.animate({ center: campus, zoom: 16, rotation: 0, duration: 350 }));
};
