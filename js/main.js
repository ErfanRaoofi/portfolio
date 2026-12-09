/* Erfan Raoofi — portfolio · shared: language toggle (FA/EN), mobile menu, header, scroll reveal, progress */
(function () {
  'use strict';
  var root = document.documentElement;
  var STORAGE_KEY = 'erfan-lang';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var listeners = [];
  var ER = window.ER = { rm: RM, fine: FINE, lang: function () { return root.lang === 'en' ? 'en' : 'fa'; }, onLang: function (cb) { listeners.push(cb); } };

  var meta = {
    fa: { title: 'عرفان رئوفی | توسعه‌دهنده فرانت‌اند',
      description: 'عرفان رئوفی، توسعه‌دهنده فرانت‌اند با حدود ۷ سال تجربه و تخصص در Angular. پروژه‌های وردپرس، متن‌باز و بیشتر.',
      photoAlt: 'پرتره عرفان رئوفی', menuLabel: 'منو', langToggleLabel: 'Switch language to English', ogLocale: 'fa_IR' },
    en: { title: 'Erfan Raoofi | Front-End Developer',
      description: 'Erfan Raoofi, front-end developer with about 7 years of experience and a strong focus on Angular. WordPress, open-source and more.',
      photoAlt: 'Portrait of Erfan Raoofi', menuLabel: 'Menu', langToggleLabel: 'تغییر زبان به فارسی', ogLocale: 'en_US' }
  };
  function setMeta(sel, attr, v) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, v); }

  function applyLanguage(lang) {
    if (lang !== 'en') lang = 'fa';
    var m = meta[lang];
    root.lang = lang; root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title = m.title;
    setMeta('meta[name="description"]', 'content', m.description);
    setMeta('meta[property="og:title"]', 'content', m.title);
    setMeta('meta[property="og:description"]', 'content', m.description);
    setMeta('meta[property="og:locale"]', 'content', m.ogLocale);
    document.querySelectorAll('img[data-photo]').forEach(function (el) { el.alt = m.photoAlt; });
    document.querySelectorAll('img[data-alt-fa]').forEach(function (el) { el.alt = lang === 'en' ? el.getAttribute('data-alt-en') : el.getAttribute('data-alt-fa'); });
    var mb = document.getElementById('menu-toggle'); if (mb) mb.setAttribute('aria-label', m.menuLabel);
    var lb = document.getElementById('lang-toggle'); if (lb) lb.setAttribute('aria-label', m.langToggleLabel);
    listeners.forEach(function (cb) { try { cb(lang); } catch (e) {} });
  }
  var img0 = document.querySelector('.hero img[src*="headshot"]'); if (img0) img0.setAttribute('data-photo', '');
  applyLanguage(root.lang === 'en' ? 'en' : 'fa');
  var lt = document.getElementById('lang-toggle');
  if (lt) lt.addEventListener('click', function () {
    var next = root.lang === 'fa' ? 'en' : 'fa';
    applyLanguage(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
  });

  /* mobile menu */
  var mt = document.getElementById('menu-toggle'), nav = document.getElementById('nav');
  function closeMenu() { if (!mt || !nav) return; mt.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); root.classList.remove('menu-open'); }
  if (mt && nav) {
    mt.addEventListener('click', function () {
      var open = mt.getAttribute('aria-expanded') === 'true';
      mt.setAttribute('aria-expanded', String(!open)); nav.classList.toggle('is-open', !open); root.classList.toggle('menu-open', !open);
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target) && !mt.contains(e.target)) closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 860) closeMenu(); });
  }

  /* header state + progress */
  var header = document.getElementById('site-header'), bar = document.getElementById('progress'), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 12);
    if (bar) { var h = root.scrollHeight - window.innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')'; }
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  /* scroll reveal */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !RM) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else { items.forEach(function (el) { el.classList.add('in'); }); }

  var y = document.getElementById('year'); if (y) y.textContent = String(new Date().getFullYear());

  /* helper: split text into word spans for reveal-by-word */
  ER.splitWords = function (el) {
    var n = 0;
    el.querySelectorAll('.t-fa, .t-en').forEach(function (span) {
      var words = span.textContent.trim().split(/\s+/);
      span.setAttribute('aria-label', span.textContent.trim());
      span.innerHTML = words.map(function (w) {
        return '<span class="w" aria-hidden="true"><span class="wi" style="--i:' + (n++) + '">' + w + '</span></span>';
      }).join(' ');
      n = 0;
    });
  };
})();


/* V3b — IDE behaviours: scroll-spy tabs/tree, minimap, command palette (Ctrl/Cmd+K), status bar */
(function () {
  'use strict';
  var ER = window.ER, rm = ER.rm, root = document.documentElement;

  /* hero JSON lines stagger */
  var hc = document.querySelector('.hero-code');
  if (hc) {
    hc.querySelectorAll('.ln').forEach(function (l, i) { l.style.setProperty('--i', i); });
    setTimeout(function () { hc.classList.add('go'); }, rm ? 0 : 700);
  }

  /* ---------- scroll-spy ---------- */
  var ids = ['top', 'about', 'skills', 'experience', 'projects', 'contact'];
  var names = { top: 'README.md', about: 'about.md', skills: 'skills.json', experience: 'experience.git', projects: 'projects.ts', contact: 'contact.ts' };
  var links = document.querySelectorAll('[data-spy]'), crumb = document.getElementById('crumb-file'), pos = document.getElementById('sb-pos');
  var tabsBar = document.querySelector('.tabs');
  var cur = '';
  function spy() {
    var y = window.innerHeight * 0.4, now = 'top';
    ids.forEach(function (id) { var s = document.getElementById(id); if (!s) return; if (s.getBoundingClientRect().top <= y) now = id; });
    if (now !== cur) {
      cur = now;
      links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('data-spy') === now); });
      if (crumb) crumb.textContent = names[now];
      var t = tabsBar && tabsBar.querySelector('.is-active');
      if (t && tabsBar.scrollWidth > tabsBar.clientWidth) tabsBar.scrollLeft = t.offsetLeft - 40;
    }
    var h = root.scrollHeight - window.innerHeight, f = h > 0 ? window.scrollY / h : 0;
    if (pos) pos.textContent = 'Ln ' + (1 + Math.round(f * 214)) + ', Col ' + (1 + Math.round(f * 37) % 40);
    updateView();
  }

  /* ---------- minimap ---------- */
  var mm = document.getElementById('minimap'), bars = document.getElementById('mm-bars'), view = document.getElementById('mm-view');
  var scale = 0, mmH = 0;
  function buildMap() {
    if (!mm || getComputedStyle(mm).display === 'none') return;
    mmH = mm.clientHeight; var docH = root.scrollHeight; scale = Math.min(mmH / docH, 0.2);
    var ed = document.querySelector('.editor'), er = ed.getBoundingClientRect(), mw = mm.clientWidth - 14;
    var colW = Math.min(er.width, 1000), x0 = er.left + (er.width - colW) / 2 + window.scrollX, frag = document.createDocumentFragment();
    document.querySelectorAll('[data-mm]').forEach(function (el) {
      var r = el.getBoundingClientRect(), top = (r.top + window.scrollY) * scale, h = Math.max(3, r.height * scale);
      var left = 7 + Math.max(0, (r.left - (er.left + (er.width - colW) / 2)) / colW) * mw, w = Math.max(8, Math.min(mw, (r.width / colW) * mw));
      var kind = el.classList.contains('sec-head') ? 'h' : el.classList.contains('card') ? 'c' : el.querySelector('img') ? 'im' : '';
      // split tall blocks into line-like strips
      var strips = Math.max(1, Math.floor(h / 4));
      for (var i = 0; i < strips; i++) {
        var b = document.createElement('i');
        if (kind) b.className = kind;
        var sw = kind === 'h' ? w * 0.55 : w * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7 + top)));
        b.style.cssText = 'top:' + (top + i * (h / strips)).toFixed(1) + 'px;height:' + Math.max(2, h / strips - 1.5).toFixed(1) + 'px;inset-inline-start:' + left.toFixed(1) + 'px;width:' + sw.toFixed(1) + 'px';
        frag.appendChild(b);
      }
    });
    bars.innerHTML = ''; bars.appendChild(frag);
    updateView();
  }
  function updateView() {
    if (!view || !scale) return;
    view.style.height = (window.innerHeight * scale).toFixed(1) + 'px';
    view.style.transform = 'translateY(' + (window.scrollY * scale).toFixed(1) + 'px)';
  }
  if (mm) {
    var drag = false;
    function jump(e) { var r = mm.getBoundingClientRect(); window.scrollTo({ top: ((e.clientY - r.top) / scale) - window.innerHeight / 2, behavior: drag ? 'auto' : 'smooth' }); }
    mm.addEventListener('pointerdown', function (e) { drag = true; mm.setPointerCapture(e.pointerId); jump(e); });
    mm.addEventListener('pointermove', function (e) { if (drag) jump(e); });
    mm.addEventListener('pointerup', function () { drag = false; });
  }
  var rt; function rebuildSoon() { clearTimeout(rt); rt = setTimeout(buildMap, 250); }
  window.addEventListener('resize', rebuildSoon); window.addEventListener('load', function () { setTimeout(buildMap, 300); setTimeout(buildMap, 1500); });
  ER.onLang(function () { rebuildSoon(); updateSB(); });
  var tk = false; window.addEventListener('scroll', function () { if (!tk) { tk = true; requestAnimationFrame(function () { tk = false; spy(); }); } }, { passive: true });
  function updateSB() { var s = document.getElementById('sb-lang'); if (s) s.textContent = ER.lang().toUpperCase(); }
  updateSB(); spy();

  /* ---------- command palette ---------- */
  var pal = document.getElementById('palette'), input = document.getElementById('pal-input'), list = document.getElementById('pal-list'), hint = document.getElementById('pal-hint');
  var cmds = [
    { id: 'top', i: '▤', fa: 'خانه (README.md)', en: 'Home (README.md)', k: 'readme top home', go: '#top' },
    { id: 'about', i: '▤', fa: 'درباره من (about.md)', en: 'About (about.md)', k: 'about', go: '#about' },
    { id: 'skills', i: '{}', fa: 'مهارت‌ها (skills.json)', en: 'Skills (skills.json)', k: 'skills', go: '#skills' },
    { id: 'experience', i: '⎇', fa: 'سوابق (experience.git)', en: 'Experience (experience.git)', k: 'experience git', go: '#experience' },
    { id: 'projects', i: 'TS', fa: 'پروژه‌ها (projects.ts)', en: 'Projects (projects.ts)', k: 'projects', go: '#projects' },
    { id: 'contact', i: 'TS', fa: 'تماس (contact.ts)', en: 'Contact (contact.ts)', k: 'contact', go: '#contact' },
    { id: 'lang', i: '⇄', fa: 'تغییر زبان به English', en: 'Switch language to فارسی', k: 'language lang toggle translate', act: 'lang' },
    { id: 'mail', i: '@', fa: 'ارسال ایمیل', en: 'Send email', k: 'email mail', href: 'mailto:erfan.raoofi@gmail.com' },
    { id: 'gh', i: '↗', fa: 'باز کردن گیت‌هاب', en: 'Open GitHub', k: 'github git', href: 'https://github.com/ErfanRaoofi', ext: 1 },
    { id: 'li', i: '↗', fa: 'باز کردن لینکدین', en: 'Open LinkedIn', k: 'linkedin', href: 'https://www.linkedin.com/in/erfan-raoofi-9a43a3211/', ext: 1 }
  ];
  var sel = 0, shown = [];
  function label(c) { return ER.lang() === 'en' ? c.en : c.fa; }
  function render() {
    var q = input.value.trim().toLowerCase();
    shown = cmds.filter(function (c) { return !q || (c.fa + ' ' + c.en + ' ' + c.k).toLowerCase().indexOf(q) > -1; });
    if (sel >= shown.length) sel = 0;
    list.innerHTML = '';
    if (!shown.length) { var e = document.createElement('li'); e.className = 'pal-empty'; e.textContent = ER.lang() === 'en' ? 'No matching commands' : 'موردی پیدا نشد'; list.appendChild(e); return; }
    shown.forEach(function (c, i) {
      var li = document.createElement('li'); li.setAttribute('role', 'option'); if (i === sel) li.className = 'sel';
      li.innerHTML = '<span class="pi"></span><span class="pt"></span><span class="ph"></span>';
      li.children[0].textContent = c.i; li.children[1].textContent = label(c); li.children[2].textContent = c.go || (c.act ? '' : '');
      li.addEventListener('click', function () { run(c); });
      li.addEventListener('pointermove', function () { sel = i; mark(); });
      list.appendChild(li);
    });
  }
  function mark() { Array.prototype.forEach.call(list.children, function (li, i) { li.classList.toggle('sel', i === sel); }); var s = list.children[sel]; if (s && s.scrollIntoView) s.scrollIntoView({ block: 'nearest' }); }
  var lastFocus = null;
  function open() {
    lastFocus = document.activeElement; pal.hidden = false; input.value = ''; sel = 0;
    input.placeholder = ER.lang() === 'en' ? 'Type a command or search…' : 'یک دستور بنویسید یا جست‌وجو کنید…';
    hint.textContent = ER.lang() === 'en' ? '↑↓ navigate · Enter select · Esc close' : '↑↓ حرکت · Enter انتخاب · Esc بستن';
    render(); input.focus();
  }
  function close() { pal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function run(c) {
    close();
    if (c.go) { var t = document.querySelector(c.go); if (t) t.scrollIntoView({ behavior: rm ? 'auto' : 'smooth', block: 'start' }); }
    else if (c.act === 'lang') document.getElementById('lang-toggle').click();
    else if (c.href) { if (c.ext) window.open(c.href, '_blank', 'noopener'); else window.location.href = c.href; }
  }
  document.querySelectorAll('[data-open-palette]').forEach(function (b) { b.addEventListener('click', open); });
  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); return; }
    if (pal.hidden) return;
    if (e.key === 'Escape') { close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); if (shown[sel]) run(shown[sel]); }
    else if (e.key === 'Tab') { e.preventDefault(); input.focus(); }
  });
  input.addEventListener('input', function () { sel = 0; render(); });
  pal.addEventListener('pointerdown', function (e) { if (e.target === pal) close(); });
  ER.onLang(function () { if (!pal.hidden) { open(); } });
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || '');
  if (isMac) document.querySelectorAll('.pb-k,.btn-key kbd:first-child').forEach(function (k) { k.textContent = k.textContent.replace('Ctrl', '⌘'); });
})();
