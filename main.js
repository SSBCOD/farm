// Mobile menu
function toggleMenu() {
  const nav = document.getElementById('mobileNav');
  nav.classList.toggle('open');
}

// Close mobile menu on outside click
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
  header.style.boxShadow = window.scrollY > 20
    ? '0 4px 20px rgba(0,0,0,0.1)'
    : 'none';
});

// Contact form
function submitForm(e) {
  e.preventDefault();
  const form = e.target;
  const success = document.getElementById('formSuccess');
  const btn = form.querySelector('button[type="submit"]');

  btn.textContent = 'Отправляем...';
  btn.disabled = true;

  setTimeout(() => {
    form.reset();
    success.classList.add('show');
    btn.textContent = 'Отправить заявку';
    btn.disabled = false;
    setTimeout(() => success.classList.remove('show'), 5000);
  }, 1000);
}

// Scroll animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .horse-card, .review-card, .benefit, .gallery-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// Smooth scroll for anchor links (for older browsers)
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
