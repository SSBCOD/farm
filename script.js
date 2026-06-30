/* =========================================================
   ГДЕ ЧТО МЕНЯТЬ:
   - Список проектов:        массив PROJECTS ниже
   - Текст "Обо мне"/контакты: объект ABOUT ниже
   - Слова бегущей строки:   массив MARQUEE_WORDS
   ========================================================= */

// ---------- ДАННЫЕ ПРОЕКТОВ (легко добавлять/убирать) ----------
const PROJECTS = [
  { img: 'p1.jpg',  title: 'Unicef',                              category: 'SMM Design' },
  { img: 'p2.jpg',  title: 'Samruk Kazyna Store',                  category: 'Графический дизайн' },
  { img: 'p3.jpg',  title: 'Kazakhtelecom',                        category: 'SMM Design' },
  { img: 'p4.jpg',  title: 'ALT University',                       category: 'Брендинг' },
  { img: 'p5.jpg',  title: 'Asia Park',                             category: 'SMM Design' },
  { img: 'p6.jpg',  title: 'Riviera International School',         category: 'Брендинг' },
  { img: 'p7.jpg',  title: 'High School of Burabay',                category: 'Графический дизайн' },
  { img: 'p8.jpg',  title: 'Благотворительный фонд +1',             category: 'SMM Design' },
  { img: 'p9.jpg',  title: 'Astana Hub Ventures',                   category: 'Брендинг' },
  { img: 'p10.jpg', title: 'Paluan Fitness',                        category: 'SMM Design' },
  { img: 'p11.jpg', title: 'Dem Group',                             category: 'Графический дизайн' },
  { img: 'p12.jpg', title: 'Astana Venture Club',                   category: 'SMM Design' },
  { img: 'p13.jpg', title: 'Kazakhstan Para Taekwondo',             category: 'Графический дизайн' },
];

const ABOUT = {
  text: `Привет! Я дизайнер, который любит создавать проекты, цепляющие с первого взгляда.
  Для меня дизайн — это не просто красивая картинка, а инструмент, который помогает выделиться
  и донести нужную идею. Работаю быстро, внимательно отношусь к деталям и всегда довожу проект
  до результата, которым можно гордиться. Люблю понятное общение, соблюдаю дедлайны и стараюсь
  сделать так, чтобы процесс работы был максимально комфортным для клиента.`,
  email: 'tursynzhaksylyk13@gmail.com',
  telegram: 'https://t.me/tursz',
};

const MARQUEE_WORDS = [
  'Жақсылық Тұрсын', 'СММ дизайнер', 'Дизайнер-верстальщик', 'Графический дизайнер',
];

const TAPE_COLORS = ['tape-red', 'tape-yellow', 'tape-black', 'tape-blue', 'tape-purple'];

// ---------- БЕГУЩАЯ СТРОКА (бесшовная: контент дублируется х2) ----------
function buildMarquee() {
  const track = document.getElementById('marquee-track');
  const itemsHtml = MARQUEE_WORDS
    .map(w => `<span class="marquee-item">${w} <span aria-hidden="true">☺</span></span>`)
    .join('');
  // дублируем дважды подряд — анимация translateX(-50%) даёт бесшовный цикл
  track.innerHTML = itemsHtml + itemsHtml;
}

// ---------- ГЕНЕРАЦИЯ КАРТОЧЕК ПРОЕКТОВ ----------
function buildProjectCards() {
  const track = document.getElementById('work-track');
  const aboutCard = track.querySelector('.about-card'); // вставляем проекты ПЕРЕД ней

  PROJECTS.forEach((project, i) => {
    const angle = (Math.random() * 8 - 4).toFixed(1); // от -4 до +4 градусов
    const tape = TAPE_COLORS[i % TAPE_COLORS.length];

    const card = document.createElement('div');
    card.className = 'paper-card';
    card.style.transform = `rotate(${angle}deg)`;

    card.innerHTML = `
      <div class="tape ${tape}"></div>
      <div class="paper-thumb">
        <img src="images/${project.img}" alt="${project.title}"
             onerror="this.style.display='none'; this.parentElement.insertAdjacentHTML('beforeend', '<div class=\\'thumb-fallback\\'>${project.title}</div>');" />
      </div>
      <p class="paper-caption">${project.title}</p>
      <p class="paper-category">${project.category}</p>
    `;

    track.insertBefore(card, aboutCard);
  });

  // случайный наклон и для самой карточки About
  aboutCard.style.transform = 'rotate(-2deg)';
}

// ---------- ЗАПОЛНЕНИЕ БЛОКА "ОБО МНЕ" ----------
function fillAbout() {
  document.getElementById('about-text').textContent = ABOUT.text.replace(/\s+/g, ' ').trim();

  const emailLink = document.getElementById('about-email');
  emailLink.href = `mailto:${ABOUT.email}`;
  emailLink.textContent = ABOUT.email;

  const tgLink = document.getElementById('about-tg');
  tgLink.href = ABOUT.telegram;
  tgLink.textContent = '@' + ABOUT.telegram.split('/').pop();
}

// ---------- АНИМАЦИИ: ЭКРАН 1 УЕЗЖАЕТ ВВЕРХ, ЭКРАН 2 ЕДЕТ ГОРИЗОНТАЛЬНО ----------
function initScrollAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  const intro = document.getElementById('screen-intro');
  const spacer = document.getElementById('reveal-spacer');
  const work = document.getElementById('screen-work');
  const track = document.getElementById('work-track');

  // Сколько пикселей нужно ленте, чтобы проехать всю ширину (последняя карточка у края)
  const getScrollDistance = () => Math.max(track.scrollWidth - window.innerWidth, 0);

  // --- Фаза 1: интро (фиксированный слой) уезжает вверх, открывая ленту работ ---
  // Привязываемся к спейсеру: пока прокручиваем его 100vh — интро поднимается на -100%.
  gsap.to(intro, {
    yPercent: -100,
    ease: 'none',
    scrollTrigger: {
      trigger: spacer,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  // --- Фаза 2: лента работ. Вертикальный скролл -> горизонтальный сдвиг ленты ---
  // Пиннится только этот экран — поэтому конфликта пинов нет, работает плавно.
  gsap.to(track, {
    x: () => -getScrollDistance(),
    ease: 'none',
    scrollTrigger: {
      trigger: work,
      start: 'top top',
      end: () => '+=' + getScrollDistance(),
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true, // пересчёт ширины при ресайзе/повороте экрана
    },
  });
}

// ---------- ИНИЦИАЛИЗАЦИЯ ----------
document.addEventListener('DOMContentLoaded', () => {
  buildMarquee();
  buildProjectCards();
  fillAbout();
  initScrollAnimations();
});
