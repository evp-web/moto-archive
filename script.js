/* ==========================================================================
   MOTO ARCHIVE — script.js
   Чистый JavaScript без библиотек.

   ЧТО ЗДЕСЬ ЕСТЬ:
   01. Словарь переводов RU / EN        — редактируйте тексты здесь
   02. Переключение языка (сохраняется между визитами)
   03. Шапка: компактный режим + индикатор прокрутки
   04. Мобильное меню
   05. Анимации появления при прокрутке
   06. Подсветка текущего раздела в меню
   07. Кнопки «Запросить информацию» → форма с выбранной моделью
   08. Демонстрационная форма (без отправки на сервер)
   09. Ссылки-заглушки социальных сетей → аккуратное уведомление
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     01. СЛОВАРЬ ПЕРЕВОДОВ
     Ключи совпадают с атрибутами data-i18n в index.html.
     Чтобы изменить текст на сайте — меняйте его здесь (для RU и EN).
  ------------------------------------------------------------------------ */
  var I18N = {

    ru: {
      'doc.title': 'MOTO ARCHIVE — Машины с историей. Истории без конца.',
      'doc.description': 'MOTO ARCHIVE — концептуальный европейский онлайн-шоурум классических и ретро-мотоциклов. Коллекция из трёх характеров: NORD 500, AUREL 650, VETTA 750.',

      'a11y.skip': 'Перейти к коллекции',
      'a11y.menuOpen': 'Открыть меню',
      'a11y.menuClose': 'Закрыть меню',

      'header.logoMicro': 'Европейский концепт-шоурум',
      'header.menu': 'Меню',
      'nav.collection': 'Коллекция',
      'nav.stories': 'История',
      'nav.philosophy': 'Философия',
      'nav.contact': 'Контакты',

      'hero.imgAlt': 'Классические мотоциклы в тёплом свете европейского вечера',
      'hero.title': 'Машины с историей.<br><em>Истории без конца.</em>',
      'hero.sub': 'Коллекция классических мотоциклов, объединённых характером, дизайном и духом европейской мотоциклетной культуры.',
      'hero.cta': 'Открыть коллекцию',








      'collection.kicker': 'Коллекция — Collection',
      'collection.title': 'Коллекция',
      'collection.sub': '<em>Три характера. Три истории. Одна культура.</em>',
      'collection.modelNo': 'Модель',
      'collection.charLabel': 'Характер',
      'collection.storyBtn': 'История модели',

      'nord.imgAlt': 'NORD 500 — европейский скрэмблер с песочным баком',
      'nord.type': 'Европейский scrambler · 1980-е',
      'nord.desc': 'Универсальный мотоцикл с песочным баком, чёрной рамой, спицованными колёсами и высоким рулём.',
      'nord.char': 'Свобода, путешествия, независимость.',

      'aurel.imgAlt': 'AUREL 650 — британская классика с тёмно-зелёным баком',
      'aurel.type': 'Британская классика · 1950-е',
      'aurel.desc': 'Элегантный дорожный мотоцикл с тёмно-зелёным баком, хромированными деталями, круглой фарой и коричневым кожаным сиденьем.',
      'aurel.char': 'Сдержанность, традиции, аристократичность.',

      'vetta.imgAlt': 'VETTA 750 — итальянский café racer с бордовым баком',
      'vetta.type': 'Итальянская классика · 1970-е',
      'vetta.desc': 'Спортивный café racer с бордовым баком, низким рулём, открытым двигателем и лаконичным силуэтом.',
      'vetta.char': 'Скорость, стиль, индивидуальность.',

      'stories.kicker': 'Истории моделей — Model stories',
      'stories.title': 'Истории моделей',
      'stories.sub': '<em>Каждая машина хранит свою дорогу. Мы лишь записываем её со слов металла, кожи и краски.</em>',
      'stories.storyNo': 'История',
      'stories.featLabel': 'Дизайнерские особенности',
      'stories.requestBtn': 'Запросить информацию',

      'story.nord.imgAlt': 'Фара, руль и песочный бак NORD 500 крупным планом',
      'story.nord.detailAlt': 'Двигатель NORD 500 крупным планом',
      'story.nord.cap': 'MODEL 01 — SCRAMBLER · 1980-Е',
      'story.nord.p1': 'NORD 500 создан для дорог, которые заканчиваются — и продолжаются грунтовкой. Высокий руль, спицованные колёса и собранная, «дорожная» геометрия складываются в мотоцикл, который не спорит с маршрутом, а принимает его целиком.',
      'story.nord.p2': 'Песочный бак стал его подписью: тёплый, спокойный оттенок, который красиво стареет вместе с владельцем. Чёрная рама держит форму строго и без единой лишней детали — так выглядят машины, собранные для дела, а не для витрины.',
      'story.nord.char': 'свобода · путешествия · независимость',
      'story.nord.f1': 'Песочный бак — фирменный оттенок коллекции',
      'story.nord.f2': 'Чёрная рама без декоративных излишеств',
      'story.nord.f3': 'Спицованные колёса и высокий руль',
      'story.nord.f4': 'Прямая, открытая посадка для долгих дорог',

      'story.aurel.imgAlt': 'Фара, руль и тёмно-зелёный бак AUREL 650 крупным планом',
      'story.aurel.detailAlt': 'Двигатель и хромированные детали AUREL 650 крупным планом',
      'story.aurel.cap': 'MODEL 02 — BRITISH CLASSIC · 1950-Е',
      'story.aurel.p1': 'AUREL 650 — мотоцикл другой эпохи: времени, когда техника обязана была быть красивой. Тёмно-зелёный бак, хром, круглая фара и коричневое кожаное сиденье — британская школа в самой сдержанной своей форме.',
      'story.aurel.p2': 'Он не торопится и ничего не доказывает. Он просто едет — ровно, тихо, с достоинством, как вещь, которой пользуются десятилетиями и бережно передают дальше.',
      'story.aurel.char': 'сдержанность · традиции · аристократичность',
      'story.aurel.f1': 'Глубокий тёмно-зелёный бак с хромированными акцентами',
      'story.aurel.f2': 'Круглая фара — классический силуэт передней части',
      'story.aurel.f3': 'Коричневое кожаное сиденье тёплого оттенка',
      'story.aurel.f4': 'Выверенные пропорции дорожной классики',

      'story.vetta.imgAlt': 'Фара, руль и бордовый бак VETTA 750 крупным планом',
      'story.vetta.detailAlt': 'Открытый двигатель VETTA 750 крупным планом',
      'story.vetta.cap': 'MODEL 03 — CAFÉ RACER · 1970-Е',
      'story.vetta.p1': 'VETTA 750 — итальянский характер: низкий руль, собранный силуэт, открытый двигатель и линия, которая кажется быстрой даже на подставке. Это café racer в чистом виде — мотоцикл коротких вечеров и длинных проспектов.',
      'story.vetta.p2': 'Бордовый бак — его голос. Цвет, в котором есть и скорость, и старая элегантность: не кричащий, а глубокий, как лак на музыкальном инструменте.',
      'story.vetta.char': 'скорость · стиль · индивидуальность',
      'story.vetta.f1': 'Бордовый бак — акцент всего силуэта',
      'story.vetta.f2': 'Низкий руль и сжатая, спортивная посадка',
      'story.vetta.f3': 'Открытый двигатель как часть эстетики',
      'story.vetta.f4': 'Лаконичный хвост без лишних деталей',

      'philosophy.kicker': 'Философия — Philosophy',
      'philosophy.title': 'Больше, чем машина.',
      'philosophy.sub': '<em>Три принципа, по которым собрана эта коллекция.</em>',
      'philosophy.p1.statement': 'Характер важнее цифр.',
      'philosophy.p1.note': 'Цифры забываются — характер узнаётся с первого взгляда и остаётся с вами.',
      'philosophy.p2.statement': 'Уважение к классической мотоциклетной культуре.',
      'philosophy.p2.note': 'Каждая машина — страница большой европейской истории дорог, которую стоит перелистывать медленно.',
      'philosophy.p3.statement': 'Красота в пропорциях, материалах и деталях.',
      'philosophy.p3.note': 'Честная форма: металл, кожа, краска — и ничего случайного.',

      'contact.kicker': 'Контакты — Contact',
      'contact.title': 'Ваша следующая история начинается <em>здесь</em>.',
      'contact.lead': 'Расскажите, какой мотоцикл вас заинтересовал, и узнайте больше о характере каждой машины.',
      'contact.telegram': 'Написать в Telegram',
      'contact.channelsNote': 'Telegram — связь с проектом',
      'contact.formTitle': 'Форма запроса — Request form',
      'contact.nameLabel': 'Имя',
      'contact.namePh': 'Как к вам обращаться?',
      'contact.wayLabel': 'Контакт для обратной связи',
      'contact.wayPh': 'E-mail, Telegram или телефон',
      'contact.modelLabel': 'Интересующая модель',
      'contact.modelPh': 'Выберите модель',
      'contact.msgLabel': 'Сообщение',
      'contact.msgPh': 'Расскажите, что вас интересует…',
      'contact.submit': 'Отправить запрос',
      'contact.demoNote': 'Демонстрационная форма · данные никуда не передаются',
      'contact.okTitle': 'Сообщение не отправлено.',
      'contact.okTitleNamed': '<em>{name}</em>, сообщение не отправлено.',
      'contact.okText': 'Это демонстрационная форма. Данные никуда не переданы, и связаться с вами по этой форме невозможно.',
      'contact.okAgain': 'Заполнить ещё раз',

      'footer.slogan': 'Машины с историей. Истории без конца.',
      'footer.navTitle': 'Разделы',
      'footer.socialTitle': 'Социальные сети',
      'footer.fiction': 'Концептуальный проект. Все модели мотоциклов вымышлены.',
      'footer.top': 'Наверх',

      'toast.placeholder': 'Ссылка пока не указана — добавьте её в index.html (см. README).'
    },

    en: {
      'doc.title': 'MOTO ARCHIVE — Machines with a past. Stories without an end.',
      'doc.description': 'MOTO ARCHIVE — a conceptual European online showroom of classic and retro motorcycles. A collection of three characters: NORD 500, AUREL 650, VETTA 750.',

      'a11y.skip': 'Go to the collection',
      'a11y.menuOpen': 'Open menu',
      'a11y.menuClose': 'Close menu',

      'header.logoMicro': 'European concept showroom',
      'header.menu': 'Menu',
      'nav.collection': 'Collection',
      'nav.stories': 'Stories',
      'nav.philosophy': 'Philosophy',
      'nav.contact': 'Contact',

      'hero.imgAlt': 'Classic motorcycles in the warm light of a European evening',
      'hero.title': 'Machines with a past.<br><em>Stories without an end.</em>',
      'hero.sub': 'A collection of classic motorcycles united by character, design and the spirit of European motorcycle culture.',
      'hero.cta': 'Open the collection',








      'collection.kicker': 'Collection',
      'collection.title': 'The Collection',
      'collection.sub': '<em>Three characters. Three stories. One culture.</em>',
      'collection.modelNo': 'Model',
      'collection.charLabel': 'Character',
      'collection.storyBtn': "The model's story",

      'nord.imgAlt': 'NORD 500 — a European scrambler with a sand-coloured tank',
      'nord.type': 'European scrambler · 1980s',
      'nord.desc': 'An all-round motorcycle with a sand-coloured tank, black frame, spoked wheels and a high handlebar.',
      'nord.char': 'Freedom, travel, independence.',

      'aurel.imgAlt': 'AUREL 650 — British classic with a dark green tank',
      'aurel.type': 'British classic · 1950s',
      'aurel.desc': 'An elegant roadster with a dark green tank, chromed details, a round headlamp and a brown leather saddle.',
      'aurel.char': 'Restraint, tradition, aristocracy.',

      'vetta.imgAlt': 'VETTA 750 — Italian café racer with a burgundy tank',
      'vetta.type': 'Italian classic · 1970s',
      'vetta.desc': 'A sporty café racer with a burgundy tank, low handlebars, an exposed engine and a clean silhouette.',
      'vetta.char': 'Speed, style, individuality.',

      'stories.kicker': 'Model stories',
      'stories.title': 'Model stories',
      'stories.sub': '<em>Every machine keeps its own road. We only write it down in the words of metal, leather and paint.</em>',
      'stories.storyNo': 'Story',
      'stories.featLabel': 'Design features',
      'stories.requestBtn': 'Request information',

      'story.nord.imgAlt': 'A close-up of the NORD 500 headlight, handlebars and sand-coloured tank',
      'story.nord.detailAlt': 'A close-up of the NORD 500 engine',
      'story.nord.cap': 'MODEL 01 — SCRAMBLER · 1980s',
      'story.nord.p1': 'NORD 500 was made for roads that end — and continue as gravel tracks. A high handlebar, spoked wheels and a composed, road-bred geometry add up to a motorcycle that never argues with the route, but takes it whole.',
      'story.nord.p2': 'The sand-coloured tank became its signature: a warm, calm tone that ages beautifully alongside its owner. The black frame holds its shape strictly, without a single superfluous detail — this is what machines built for the road, not for the shop window, look like.',
      'story.nord.char': 'freedom · travel · independence',
      'story.nord.f1': 'Sand-coloured tank — the signature tone of the collection',
      'story.nord.f2': 'Black frame with no decorative excess',
      'story.nord.f3': 'Spoked wheels and a high handlebar',
      'story.nord.f4': 'Upright, open riding position for long roads',

      'story.aurel.imgAlt': 'A close-up of the AUREL 650 headlight, handlebars and dark green tank',
      'story.aurel.detailAlt': 'A close-up of the AUREL 650 engine and chrome details',
      'story.aurel.cap': 'MODEL 02 — BRITISH CLASSIC · 1950s',
      'story.aurel.p1': 'AUREL 650 comes from another era: a time when machines were obliged to be beautiful. A dark green tank, chrome, a round headlamp and a brown leather saddle — the British school in its most restrained form.',
      'story.aurel.p2': 'It never hurries and proves nothing. It simply rides — evenly, quietly, with dignity, like a thing used for decades and carefully passed on.',
      'story.aurel.char': 'restraint · tradition · aristocracy',
      'story.aurel.f1': 'Deep dark-green tank with chromed accents',
      'story.aurel.f2': 'Round headlamp — the classic front-end silhouette',
      'story.aurel.f3': 'Brown leather saddle in a warm tone',
      'story.aurel.f4': 'Measured proportions of a road classic',

      'story.vetta.imgAlt': 'A close-up of the VETTA 750 headlight, handlebars and burgundy tank',
      'story.vetta.detailAlt': 'A close-up of the VETTA 750 exposed engine',
      'story.vetta.cap': 'MODEL 03 — CAFÉ RACER · 1970s',
      'story.vetta.p1': 'VETTA 750 is Italian character: low handlebars, a tucked-in silhouette, an exposed engine and a line that looks fast even on its stand. A café racer in its purest form — a motorcycle of short evenings and long avenues.',
      'story.vetta.p2': 'The burgundy tank is its voice. A colour that holds both speed and old elegance: not loud, but deep — like the lacquer of a musical instrument.',
      'story.vetta.char': 'speed · style · individuality',
      'story.vetta.f1': 'Burgundy tank — the accent of the whole silhouette',
      'story.vetta.f2': 'Low handlebars and a tight, sporty riding position',
      'story.vetta.f3': 'Exposed engine as part of the aesthetics',
      'story.vetta.f4': 'Clean tail with nothing superfluous',

      'philosophy.kicker': 'Philosophy',
      'philosophy.title': 'More than a machine.',
      'philosophy.sub': '<em>Three principles behind this collection.</em>',
      'philosophy.p1.statement': 'Character matters more than numbers.',
      'philosophy.p1.note': 'Numbers are forgotten — character is recognised at first glance and stays with you.',
      'philosophy.p2.statement': 'Respect for classic motorcycle culture.',
      'philosophy.p2.note': "Every machine is a page of Europe's long story of roads — worth turning slowly.",
      'philosophy.p3.statement': 'Beauty in proportion, material and detail.',
      'philosophy.p3.note': 'Honest form: metal, leather, paint — and nothing accidental.',

      'contact.kicker': 'Contact',
      'contact.title': 'Your next story begins <em>here</em>.',
      'contact.lead': 'Tell us which motorcycle caught your eye and discover more about the character of each machine.',
      'contact.telegram': 'Write on Telegram',
      'contact.channelsNote': 'Connect with the project on Telegram',
      'contact.formTitle': 'Request form',
      'contact.nameLabel': 'Name',
      'contact.namePh': 'How should we address you?',
      'contact.wayLabel': 'Contact for reply',
      'contact.wayPh': 'E-mail, Telegram or phone',
      'contact.modelLabel': 'Model of interest',
      'contact.modelPh': 'Select a model',
      'contact.msgLabel': 'Message',
      'contact.msgPh': 'Tell us what you are looking for…',
      'contact.submit': 'Send request',
      'contact.demoNote': 'Demo form · no data is sent anywhere',
      'contact.okTitle': 'Message not sent.',
      'contact.okTitleNamed': '<em>{name}</em>, your message was not sent.',
      'contact.okText': 'This is a demonstration form. No data has been transmitted, and we cannot contact you through this form.',
      'contact.okAgain': 'Fill in again',

      'footer.slogan': 'Machines with a past. Stories without an end.',
      'footer.navTitle': 'Sections',
      'footer.socialTitle': 'Social',
      'footer.fiction': 'Conceptual project. All motorcycle models are fictional.',
      'footer.top': 'Back to top',

      'toast.placeholder': 'Link not set yet — add it in index.html (see README).'
    }
  };

  /* ------------------------------------------------------------------------
     Вспомогательные функции
  ------------------------------------------------------------------------ */
  var LANG_KEY = 'motoarchive-lang';
  var lang = 'ru';

  // Безопасный доступ к localStorage (может быть недоступен в песочницах)
  function storeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* игнорируем */ }
  }

  function t(key) {
    var dict = I18N[lang] || I18N.ru;
    return dict[key] !== undefined ? dict[key] : (I18N.ru[key] !== undefined ? I18N.ru[key] : key);
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     02. ПЕРЕКЛЮЧЕНИЕ ЯЗЫКА
  ------------------------------------------------------------------------ */
  var doneTitleEl = document.getElementById('formDoneTitle');

  function applyLang(newLang) {
    lang = (newLang === 'en') ? 'en' : 'ru';
    document.documentElement.lang = lang;
    storeSet(LANG_KEY, lang);

    // Обычные тексты
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    // Тексты с разметкой (<br>, <em>)
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      el.innerHTML = t(el.getAttribute('data-i18n-html'));
    });
    // Плейсхолдеры полей
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
    });
    // Подписи изображений (alt)
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });

    // Заголовок и описание вкладки
    document.title = t('doc.title');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('doc.description'));

    // Состояние кнопок RU / EN (в шапке и в мобильном меню)
    document.querySelectorAll('.lang__btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Доступные подписи меню
    var burger = document.getElementById('burger');
    if (burger) {
      burger.setAttribute('aria-label', t(document.body.classList.contains('menu-open') ? 'a11y.menuClose' : 'a11y.menuOpen'));
    }
    var skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = t('a11y.skip');

    // Персональный заголовок подтверждения формы (если уже отправлена)
    if (doneTitleEl && doneTitleEl.dataset.doneName) {
      doneTitleEl.innerHTML = t('contact.okTitleNamed').replace('{name}', escapeHtml(doneTitleEl.dataset.doneName));
    }
  }

  document.querySelectorAll('.lang__btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      applyLang(btn.getAttribute('data-lang'));
    });
  });

  /* ------------------------------------------------------------------------
     03. ШАПКА: КОМПАКТНЫЙ РЕЖИМ + ИНДИКАТОР ПРОКРУТКИ
  ------------------------------------------------------------------------ */
  var header = document.getElementById('header');
  var progress = document.getElementById('scrollProgress');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || document.documentElement.scrollTop;

    header.classList.toggle('is-stuck', y > 60);
    header.classList.toggle('is-top', y <= 60);

    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';

    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     04. МОБИЛЬНОЕ МЕНЮ
  ------------------------------------------------------------------------ */
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menuOpen'));
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  burger.addEventListener('click', function () {
    setMenu(!document.body.classList.contains('menu-open'));
  });

  menu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () { setMenu(false); });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 960 && document.body.classList.contains('menu-open')) setMenu(false);
  });

  /* ------------------------------------------------------------------------
     05. АНИМАЦИИ ПОЯВЛЕНИЯ ПРИ ПРОКРУТКЕ
  ------------------------------------------------------------------------ */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ------------------------------------------------------------------------
     06. ПОДСВЕТКА ТЕКУЩЕГО РАЗДЕЛА В МЕНЮ
  ------------------------------------------------------------------------ */
  var navLinks = {};
  document.querySelectorAll('#nav a').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });

  if ('IntersectionObserver' in window) {
    var sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var link = navLinks[entry.target.id];
        if (!link) return;
        if (entry.isIntersecting) {
          Object.keys(navLinks).forEach(function (k) { navLinks[k].classList.remove('is-current'); });
          link.classList.add('is-current');
        }
      });
    }, { rootMargin: '-42% 0px -52% 0px' });

    ['collection', 'stories', 'philosophy', 'contact'].forEach(function (id) {
      var sec = document.getElementById(id);
      if (sec) sectionObserver.observe(sec);
    });
  }

  /* ------------------------------------------------------------------------
     07. КНОПКИ «ЗАПРОСИТЬ ИНФОРМАЦИЮ» → ФОРМА С ВЫБРАННОЙ МОДЕЛЬЮ
  ------------------------------------------------------------------------ */
  var contactSection = document.getElementById('contact');
  var modelSelect = document.getElementById('f-model');

  function headerOffset() {
    return header.getBoundingClientRect().height + 20;
  }

  function scrollToElement(el) {
    var top = el.getBoundingClientRect().top + window.scrollY - headerOffset();
    window.scrollTo({ top: top, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }

  document.querySelectorAll('.request-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var model = btn.getAttribute('data-model');

      // Если форма уже показывала подтверждение — возвращаем её на место
      showForm();
      if (model && modelSelect) modelSelect.value = model;

      scrollToElement(contactSection);

      // Мягкая подсветка поля выбора модели
      if (modelSelect) {
        modelSelect.style.transition = 'border-color .4s';
        modelSelect.style.borderBottomColor = 'var(--sand)';
        setTimeout(function () { modelSelect.style.borderBottomColor = ''; }, 1600);
      }
    });
  });

  /* ------------------------------------------------------------------------
     08. ДЕМОНСТРАЦИОННАЯ ФОРМА (без отправки на сервер)

     Как подключить настоящую отправку:
     1) Зарегистрируйтесь в бесплатном сервисе форм (например, Formspree.io
        или Web3Forms) и получите свой endpoint.
     2) В обработчике ниже замените демонстрационный блок на fetch(endpoint…).
     Пример — в README.md.
  ------------------------------------------------------------------------ */
  var form = document.getElementById('requestForm');
  var formDone = document.getElementById('formDone');
  var formReset = document.getElementById('formReset');

  function showForm() {
    if (!form.hidden) return;
    form.hidden = false;
    formDone.hidden = true;
    if (doneTitleEl) delete doneTitleEl.dataset.doneName;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Простая проверка обязательных полей
    var firstInvalid = null;
    form.querySelectorAll('input[required], textarea[required]').forEach(function (field) {
      var invalid = !field.value.trim();
      field.classList.toggle('is-error', invalid);
      if (invalid && !firstInvalid) firstInvalid = field;
    });
    if (firstInvalid) { firstInvalid.focus(); return; }

    // ---- ДЕМОНСТРАЦИЯ: показываем подтверждение, ничего не отправляя ----
    var name = document.getElementById('f-name').value.trim();
    if (doneTitleEl) {
      doneTitleEl.dataset.doneName = name;
      doneTitleEl.innerHTML = t('contact.okTitleNamed').replace('{name}', escapeHtml(name));
    }

    form.hidden = true;
    formDone.hidden = false;
    formDone.scrollIntoView({ block: 'center', behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });

  form.querySelectorAll('input, textarea').forEach(function (field) {
    field.addEventListener('input', function () { field.classList.remove('is-error'); });
  });

  formReset.addEventListener('click', function () {
    form.reset();
    showForm();
    document.getElementById('f-name').focus();
  });

  /* ------------------------------------------------------------------------
     09. ССЫЛКИ-ЗАГЛУШКИ (социальные сети и Telegram)
     После подстановки реальных адресов ссылки открываются как обычно.
  ------------------------------------------------------------------------ */
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-shown'); }, 3600);
  }

  document.querySelectorAll('[data-placeholder-link]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      // После подстановки адреса ссылка работает без дополнительных действий.
      var href = (link.getAttribute('href') || '').trim();
      if (!href || href === '#') {
        e.preventDefault();
        showToast(t('toast.placeholder'));
      }
    });
  });

  /* ------------------------------------------------------------------------
     Год в подвале и плавный переход по якорям с учётом открытого меню
  ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Плавная прокрутка для всех внутренних ссылок (с учётом высоты шапки)
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      if (!id) return;
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      setMenu(false);
      scrollToElement(target);
      try { history.replaceState(null, '', '#' + id); } catch (err) { /* песочница могла запретить */ }
    });
  });

  /* ------------------------------------------------------------------------
     СТАРТ: язык по умолчанию (или сохранённый ранее)
  ------------------------------------------------------------------------ */
  applyLang(storeGet(LANG_KEY) || 'ru');

})();
