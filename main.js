// Mobile menu
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}
document.addEventListener('click', (e) => {
  const nav = document.getElementById('mobileNav');
  const burger = document.querySelector('.burger');
  if (!nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

// Header scroll effect
window.addEventListener('scroll', () => {
  const header = document.querySelector('.header');
  header.style.boxShadow = window.scrollY > 20 ? '0 4px 20px rgba(0,0,0,0.1)' : 'none';
});

// Contact form
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const success = document.getElementById('formSuccess');
  const btn = form.querySelector('button[type="submit"]');
  btn.textContent = '...';
  btn.disabled = true;
  setTimeout(() => {
    form.reset();
    success.classList.add('show');
    btn.textContent = translations[currentLang]['form-btn'];
    btn.disabled = false;
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1000);
}

// Scroll animations with stagger
const animGroups = [
  '.product-card',
  '.horse-card',
  '.review-card',
  '.benefit',
  '.gallery-item',
  '.section-header',
  '.about-grid',
  '.contact-grid',
];

animGroups.forEach(sel => {
  document.querySelectorAll(sel).forEach(el => el.classList.add('anim-ready'));
});

const scrollObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('anim-visible');
      scrollObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.anim-ready').forEach(el => scrollObserver.observe(el));

// Counter animation for stats
function animateCounter(el, target, suffix) {
  let start = 0;
  const duration = 1400;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statEls = entry.target.querySelectorAll('.stat strong');
      statEls.forEach(el => {
        const raw = el.textContent.trim();
        if (raw.includes('+')) animateCounter(el, parseInt(raw), '+');
        else if (raw.includes('%')) animateCounter(el, parseInt(raw), '%');
      });
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.about-stats');
if (statsEl) statsObserver.observe(statsEl);

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ===== LANGUAGE SWITCHER =====
const translations = {
  ru: {
    'nav-about': 'О нас',
    'nav-products': 'Продукты',
    'nav-horses': 'Конные прогулки',
    'nav-gallery': 'Галерея',
    'nav-contact': 'Контакты',
    'hero-title': 'Натуральные продукты<br/>прямо с фермы',
    'hero-sub': 'Свежее молоко, традиционный кымыз и незабываемые конные прогулки<br/>от семьи Abdi — в живописных просторах казахской степи',
    'btn-products': 'Наши продукты',
    'btn-rides': 'Конные прогулки',
    'scroll-down': 'Прокрутите вниз',
    'badge-years': 'лет опыта',
    'about-label': 'О нашей ферме',
    'about-title': 'Традиции, которым мы верны',
    'about-p1': 'Семейная ферма Abdi — в сердце казахской степи. Мы разводим коров и лошадей, производим натуральные молочные продукты по традиционным рецептам, которые передаются из поколения в поколение.',
    'about-p2': 'Здесь всё честно: никакой химии, никаких консервантов. Только земля, солнце и труд.',
    'stat-cattle': 'голов скота',
    'stat-natural': 'натуральное',
    'stat-horses': 'лошадей',
    'products-label': 'Наши продукты',
    'products-title': 'Прямо с фермы — к вашему столу',
    'products-sub': 'Всё производится в экологически чистых условиях без химических добавок',
    'popular': 'Популярное',
    'milk-title': 'Коровье молоко',
    'milk-desc': 'Свежее цельное молоко от здоровых коров, пасущихся на открытых пастбищах. Богатое жирами и витаминами.',
    'milk-f1': 'Жирность 3.5–4.5%',
    'milk-f2': 'Ежедневный удой',
    'milk-f3': 'Без пастеризации (по запросу)',
    'milk-price': 'от 600 ₸ / литр',
    'kymyz-title': 'Кымыз',
    'kymyz-desc': 'Традиционный казахский напиток из кобыльего молока. Приготовлен по старинным рецептам — полезный, освежающий, с мягкой кислинкой.',
    'kymyz-f1': 'Натуральное брожение',
    'kymyz-f2': 'Богат пробиотиками',
    'kymyz-f3': 'Сезонный продукт (май–октябрь)',
    'kymyz-price': 'от 1 200 ₸ / литр',
    'cream-title': 'Сливки и масло',
    'cream-desc': 'Домашние сливки и сливочное масло из натурального коровьего молока. Насыщенный вкус, который не забудешь.',
    'cream-f1': 'Сливки 30–35% жирности',
    'cream-f2': 'Масло сладкосливочное',
    'cream-f3': 'Без растительных жиров',
    'cream-price': 'от 1 500 ₸ / кг',
    'btn-order': 'Заказать',
    'horses-label': 'Конный туризм',
    'horses-title': 'Конные прогулки',
    'horses-sub': 'Настоящая прогулка верхом по казахской степи — свобода, воздух и живая природа',
    'walk-title': 'Прогулка шагом',
    'walk-desc': 'Спокойная верховая прогулка без скачки. Подходит для новичков и детей. Инструктор рядом на протяжении всей прогулки.',
    'walk-d1': 'Любой уровень, дети от 5 лет',
    'walk-d2': 'Инструктор в сопровождении',
    'ride-title': 'Скачка верхом',
    'ride-desc': 'Динамичная прогулка с рысью и скачкой. Для тех, кто умеет держаться в седле и хочет настоящей скорости и адреналина.',
    'ride-d1': 'Для опытных наездников',
    'ride-d2': 'Рысь и скачка включены',
    'btn-signup': 'Записаться',
    'hour1': '1 час',
    'hour2': '2 часа',
    'ben-label1': '100% натуральное',
    'ben-desc1': 'Без химии, ГМО и консервантов',
    'ben-label2': 'Доставка',
    'ben-desc2': 'Привезём свежий продукт к вашей двери',
    'ben-label3': 'Семейная ферма',
    'ben-desc3': 'Работаем с душой и любовью к делу',
    'ben-label4': 'Ветконтроль',
    'ben-desc4': 'Все животные проходят регулярные проверки',
    'gallery-label': 'Наша жизнь',
    'gallery-title': 'Галерея фермы',
    'reviews-label': 'Отзывы',
    'reviews-title': 'Что говорят наши гости',
    'review1': '"Кымыз просто отменный! Покупаем каждое лето, дети в восторге. Настоящий вкус детства."',
    'review2': '"Брали конную прогулку — это незабываемо. Скачка по степи — что ещё нужно?"',
    'review3': '"Молоко и масло берём регулярно. Качество отличное, доставка в срок. Спасибо за труд!"',
    'contact-label': 'Свяжитесь с нами',
    'contact-title': 'Как нас найти',
    'contact-sub': 'Готовы ответить на любые вопросы, принять заказ или записать на прогулку!',
    'contact-address-label': 'Адрес',
    'contact-address': 'Алматинская область, с. Тургень',
    'contact-phone-label': 'Телефон / WhatsApp',
    'contact-hours-label': 'Режим работы',
    'contact-hours': 'Ежедневно с 8:00 до 20:00',
    'form-title': 'Оставьте заявку',
    'form-name': 'Ваше имя',
    'form-phone': 'Телефон / WhatsApp',
    'form-interest': 'Что вас интересует?',
    'form-msg': 'Сообщение',
    'form-btn': 'Отправить заявку',
    'form-success': '✅ Спасибо! Мы свяжемся с вами в ближайшее время.',
    'footer-copy': '© 2024 Ферма Abdi. Все права защищены.',
    'footer-sub': 'Натуральные продукты и конные прогулки в Казахстане',
    'select-default': 'Выберите...',
    'select-milk': 'Коровье молоко',
    'select-kymyz': 'Кымыз',
    'select-cream': 'Сливки и масло',
    'select-ride1': 'Прогулка шагом',
    'select-ride2': 'Скачка верхом',
    'ph-name': 'Введите имя',
    'ph-msg': 'Дополнительные пожелания...',
  },
  kz: {
    'nav-about': 'Біз туралы',
    'nav-products': 'Өнімдер',
    'nav-horses': 'Ат серуені',
    'nav-gallery': 'Галерея',
    'nav-contact': 'Байланыс',
    'hero-title': 'Табиғи өнімдер<br/>тікелей фермадан',
    'hero-sub': 'Жаңа сүт, дәстүрлі қымыз және ұмытылмас ат серуені<br/>Abdi отбасынан — қазақ даласының кең байтақ өлкесінде',
    'btn-products': 'Біздің өнімдер',
    'btn-rides': 'Ат серуені',
    'scroll-down': 'Төмен жылжытыңыз',
    'badge-years': 'жыл тәжірибе',
    'about-label': 'Біздің ферма туралы',
    'about-title': 'Біз ұстанатын дәстүрлер',
    'about-p1': 'Abdi отбасылық фермасы — қазақ даласының жүрегінде. Біз сиыр мен жылқы өсіреміз, ұрпақтан ұрпаққа берілетін дәстүрлі рецептер бойынша табиғи сүт өнімдерін шығарамыз.',
    'about-p2': 'Мұнда бәрі адал: ешқандай химия жоқ, консерванттар жоқ. Тек жер, күн және еңбек.',
    'stat-cattle': 'мал басы',
    'stat-natural': 'табиғи',
    'stat-horses': 'жылқы',
    'products-label': 'Біздің өнімдер',
    'products-title': 'Тікелей фермадан — үстеліңізге',
    'products-sub': 'Барлығы химиялық қоспасыз экологиялық таза жағдайда өндіріледі',
    'popular': 'Танымал',
    'milk-title': 'Сиыр сүті',
    'milk-desc': 'Ашық жайылымда жайылатын сау сиырлардан алынған жаңа толық сүт. Майлар мен витаминдерге бай.',
    'milk-f1': 'Майлылығы 3.5–4.5%',
    'milk-f2': 'Күнделікті саулым',
    'milk-f3': 'Пастеризациясыз (сұраныс бойынша)',
    'milk-price': '600 ₸-дан / литр',
    'kymyz-title': 'Қымыз',
    'kymyz-desc': 'Биенің сүтінен жасалған дәстүрлі қазақ сусыны. Ескі рецептер бойынша дайындалған — пайдалы, сергітетін, жұмсақ қышқыл дәммен.',
    'kymyz-f1': 'Табиғи ашыту',
    'kymyz-f2': 'Пробиотиктерге бай',
    'kymyz-f3': 'Маусымдық өнім (мамыр–қазан)',
    'kymyz-price': '1 200 ₸-дан / литр',
    'cream-title': 'Кілегей және май',
    'cream-desc': 'Табиғи сиыр сүтінен жасалған үй кілегейі мен сары май. Ұмытылмас байсалды дәм.',
    'cream-f1': 'Кілегей майлылығы 30–35%',
    'cream-f2': 'Тәтті кілегей майы',
    'cream-f3': 'Өсімдік майынсыз',
    'cream-price': '1 500 ₸-дан / кг',
    'btn-order': 'Тапсырыс беру',
    'horses-label': 'Ат туризмі',
    'horses-title': 'Ат серуені',
    'horses-sub': 'Қазақ даласында нағыз ат серуені — еркіндік, таза ауа және тірі табиғат',
    'walk-title': 'Жаяу серуен',
    'walk-desc': 'Шабыссыз тыныш ат серуені. Жаңадан бастаушылар мен балаларға қолайлы. Нұсқаушы бүкіл серуен бойы қасыңызда.',
    'walk-d1': 'Кез келген деңгей, 5 жастан балалар',
    'walk-d2': 'Нұсқаушы бірге',
    'ride-title': 'Шабыспен серуен',
    'ride-desc': 'Желіс пен шабыспен серпінді серуен. Ерде ұстай алатындарға және нағыз жылдамдық пен адреналин алғысы келетіндерге арналған.',
    'ride-d1': 'Тәжірибелі салт атшылар үшін',
    'ride-d2': 'Желіс пен шабыс қосылған',
    'btn-signup': 'Жазылу',
    'hour1': '1 сағат',
    'hour2': '2 сағат',
    'ben-label1': '100% табиғи',
    'ben-desc1': 'Химиясыз, ГМО-сыз және консерванттарсыз',
    'ben-label2': 'Жеткізу',
    'ben-desc2': 'Жаңа өнімді есігіңізге жеткіземіз',
    'ben-label3': 'Отбасылық ферма',
    'ben-desc3': 'Жанымызды және сүйіспеншілігімізді салып жұмыс жасаймыз',
    'ben-label4': 'Ветеринарлық бақылау',
    'ben-desc4': 'Барлық жануарлар тұрақты тексерулерден өтеді',
    'gallery-label': 'Біздің өмір',
    'gallery-title': 'Ферма галереясы',
    'reviews-label': 'Пікірлер',
    'reviews-title': 'Қонақтарымыз не дейді',
    'review1': '"Қымыз тамаша! Жазды күні сатып аламыз, балалар қатты қуанады. Балалық шақтың нағыз дәмі."',
    'review2': '"Ат серуеніне бардық — бұл ұмытылмас. Далада шабыс — тағы не керек?"',
    'review3': '"Сүт пен майды үнемі алып тұрамыз. Сапасы тамаша, жеткізу уақытылы. Еңбектеріңізге рахмет!"',
    'contact-label': 'Бізбен байланысыңыз',
    'contact-title': 'Бізді қалай табуға болады',
    'contact-sub': 'Кез келген сұраққа жауап беруге, тапсырыс қабылдауға немесе серуенге жазуға дайынбыз!',
    'contact-address-label': 'Мекенжай',
    'contact-address': 'Алматы облысы, Түрген ауылы',
    'contact-phone-label': 'Телефон / WhatsApp',
    'contact-hours-label': 'Жұмыс уақыты',
    'contact-hours': 'Күн сайын 8:00-ден 20:00-ге дейін',
    'form-title': 'Өтінім қалдырыңыз',
    'form-name': 'Сіздің атыңыз',
    'form-phone': 'Телефон / WhatsApp',
    'form-interest': 'Сізді не қызықтырады?',
    'form-msg': 'Хабарлама',
    'form-btn': 'Өтінім жіберу',
    'form-success': '✅ Рахмет! Жақын арада сізбен байланысамыз.',
    'footer-copy': '© 2024 Ферма Abdi. Барлық құқықтар қорғалған.',
    'footer-sub': 'Қазақстандағы табиғи өнімдер мен ат серуені',
    'select-default': 'Таңдаңыз...',
    'select-milk': 'Сиыр сүті',
    'select-kymyz': 'Қымыз',
    'select-cream': 'Кілегей және май',
    'select-ride1': 'Жаяу серуен',
    'select-ride2': 'Шабыспен серуен',
    'ph-name': 'Атыңызды енгізіңіз',
    'ph-msg': 'Қосымша тілектер...',
  }
};

let currentLang = localStorage.getItem('lang') || 'ru';

function switchLang(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Text content
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key] !== undefined) {
      el.textContent = translations[lang][key];
    }
  });

  // HTML content (for hero title etc with <br/>)
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    if (translations[lang][key] !== undefined) {
      el.innerHTML = translations[lang][key];
    }
  });

  // Placeholders
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (translations[lang][key] !== undefined) {
      el.placeholder = translations[lang][key];
    }
  });

  // Language buttons active state
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  // Page title
  document.title = lang === 'kz'
    ? 'Ферма Abdi — Сүт, Қымыз, Ат серуені'
    : 'Ферма Abdi — Молоко, Кымыз, Конные прогулки';
}

// Apply saved language on page load
if (currentLang !== 'ru') switchLang(currentLang);
