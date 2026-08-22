document.addEventListener('DOMContentLoaded', () => {

  // ---- Loading screen ----
  const loader = document.getElementById('loader');
  const MIN_DISPLAY = 1200;
  const start = Date.now();

  function hideLoader() {
    const elapsed = Date.now() - start;
    const wait = Math.max(0, MIN_DISPLAY - elapsed);
    setTimeout(() => loader.classList.add('hidden'), wait);
  }

  if (document.readyState === 'complete') {
    hideLoader();
  } else {
    window.addEventListener('load', hideLoader);
  }

  // ---- Sticky nav: active category highlight + click-to-scroll offset ----
  const nav = document.getElementById('catNav');
  const links = Array.from(document.querySelectorAll('.cat-link'));
  const sections = links
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function setActive(id) {
    links.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
    const activeLink = document.querySelector(`.cat-link[href="#${id}"]`);
    if (activeLink) {
      activeLink.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setActive(entry.target.id);
      }
    });
  }, {
    rootMargin: `-${nav.offsetHeight + 20}px 0px -70% 0px`,
    threshold: 0
  });

  sections.forEach(section => observer.observe(section));

  // ---- Language toggle (EL / EN) ----
  const langToggle = document.getElementById('langToggle');
  const translatable = Array.from(document.querySelectorAll('[data-en]'));
  const htmlEl = document.documentElement;
  let currentLang = localStorage.getItem('bistrot-lang') || 'el';

  function applyLang(lang) {
    translatable.forEach(el => {
      if (!el.dataset.el) {
        el.dataset.el = el.innerHTML;
      }
      el.innerHTML = lang === 'en' ? el.dataset.en : el.dataset.el;
    });
    langToggle.setAttribute('data-active', lang);
    htmlEl.setAttribute('lang', lang);
    localStorage.setItem('bistrot-lang', lang);
    currentLang = lang;
  }

  langToggle.addEventListener('click', () => {
    applyLang(currentLang === 'el' ? 'en' : 'el');
  });

  applyLang(currentLang);
});
