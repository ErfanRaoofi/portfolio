/* Erfan Raoofi — portfolio
   Small vanilla JS: language toggle (FA/EN + localStorage), mobile menu, header state. */
(function () {
  'use strict';

  var root = document.documentElement;
  var STORAGE_KEY = 'erfan-lang';

  var meta = {
    fa: {
      title: 'عرفان رئوفی | توسعه‌دهنده فرانت‌اند',
      description: 'عرفان رئوفی، توسعه‌دهنده فرانت‌اند با حدود ۷ سال تجربه و تخصص در Angular. پروژه‌های وردپرس، متن‌باز و بیشتر.',
      photoAlt: 'پرتره عرفان رئوفی',
      menuLabel: 'منو',
      langToggleLabel: 'Switch language to English',
      ogLocale: 'fa_IR'
    },
    en: {
      title: 'Erfan Raoofi | Front-End Developer',
      description: 'Erfan Raoofi, front-end developer with about 7 years of experience and a strong focus on Angular. WordPress, open-source and more.',
      photoAlt: 'Portrait of Erfan Raoofi',
      menuLabel: 'Menu',
      langToggleLabel: 'تغییر زبان به فارسی',
      ogLocale: 'en_US'
    }
  };

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function applyLanguage(lang) {
    if (lang !== 'en') lang = 'fa';
    var m = meta[lang];

    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';

    document.title = m.title;
    setMeta('meta[name="description"]', 'content', m.description);
    setMeta('meta[property="og:title"]', 'content', m.title);
    setMeta('meta[property="og:description"]', 'content', m.description);
    setMeta('meta[property="og:locale"]', 'content', m.ogLocale);

    var img = document.querySelector('.photo-frame img');
    if (img) img.alt = m.photoAlt;

    document.querySelectorAll('img[data-alt-fa]').forEach(function (el) {
      el.alt = lang === 'en' ? el.getAttribute('data-alt-en') : el.getAttribute('data-alt-fa');
    });

    var menuBtn = document.getElementById('menu-toggle');
    if (menuBtn) menuBtn.setAttribute('aria-label', m.menuLabel);

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.setAttribute('aria-label', m.langToggleLabel);
  }

  function saveLanguage(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  // Initial language (already applied pre-paint in <head>; re-apply to sync attributes)
  applyLanguage(root.lang === 'en' ? 'en' : 'fa');

  var langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      var next = root.lang === 'fa' ? 'en' : 'fa';
      applyLanguage(next);
      saveLanguage(next);
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuToggle = document.getElementById('menu-toggle');
  var nav = document.getElementById('nav');

  function closeMenu() {
    if (!menuToggle || !nav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      var open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });

    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    document.addEventListener('click', function (e) {
      if (!nav.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 820) closeMenu();
    });
  }

  /* ---------- Header background on scroll ---------- */
  var header = document.getElementById('site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
