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


(function(){
  /* active-section nav indicator */
  var links=[].slice.call(document.querySelectorAll('[data-spy]'));
  var ind=document.querySelector('.nav-ind'), ul=ind&&ind.parentNode;
  var secs=links.map(function(a){return document.getElementById(a.getAttribute('data-spy'));});
  var cur=null;
  function place(){
    if(!ind) return;
    if(!cur||window.innerWidth<=860){ind.style.opacity='0';return;}
    var r=cur.getBoundingClientRect(), p=ul.getBoundingClientRect();
    ind.style.opacity='1';
    ind.style.transform='translateX('+(r.left-p.left)+'px)';
    ind.style.width=r.width+'px';
  }
  function spy(){
    var y=window.innerHeight*.42, act=null;
    secs.forEach(function(s,i){ if(s && s.getBoundingClientRect().top<=y) act=links[i]; });
    if(act!==cur){ links.forEach(function(a){a.classList.toggle('active',a===act); if(a===act)a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current');}); cur=act; place(); }
  }
  var tk=false;
  window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(function(){tk=false;spy();});}},{passive:true});
  window.addEventListener('resize',place);
  ER.onLang(function(){setTimeout(place,60);});
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(place);
  spy();

  /* cursor glow */
  var g=document.querySelector('.cglow');
  if(g&&ER.fine&&!ER.rm){
    var tx=innerWidth/2,ty=innerHeight/3,x=tx,y2=ty,run=false;
    function loop(){x+=(tx-x)*.12;y2+=(ty-y2)*.12;g.style.transform='translate3d('+x+'px,'+y2+'px,0)';if(Math.abs(tx-x)+Math.abs(ty-y2)>.5){requestAnimationFrame(loop);}else run=false;}
    window.addEventListener('pointermove',function(e){tx=e.clientX;ty=e.clientY;g.classList.add('on');if(!run){run=true;requestAnimationFrame(loop);}},{passive:true});
    document.addEventListener('pointerleave',function(){g.classList.remove('on');});
  }

  /* card spotlight (transform only) */
  if(ER.fine&&!ER.rm){
    document.querySelectorAll('[data-spot]').forEach(function(c){
      var s=document.createElement('i'); s.className='spot'; s.setAttribute('aria-hidden','true'); c.appendChild(s);
      c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();s.style.transform='translate3d('+(e.clientX-r.left)+'px,'+(e.clientY-r.top)+'px,0)';});
    });
    /* magnetic buttons */
    document.querySelectorAll('[data-mag]').forEach(function(b){
      b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)';});
      b.addEventListener('pointerleave',function(){b.style.transform='';});
    });
  }
})();

(function(){
  /* hero photo parallax */
  var hp=document.getElementById('hphoto');
  if(hp&&!ER.rm&&window.innerWidth>860){var tk=false;addEventListener('scroll',function(){if(tk)return;tk=true;requestAnimationFrame(function(){tk=false;var y=scrollY;if(y<innerHeight*1.2)hp.style.transform='translate3d(0,'+(y*.18)+'px,0)';});},{passive:true});}
  /* timeline draw */
  var tl=document.querySelector('.tzl'),f=document.querySelector('.tz-line i');
  if(tl&&f){ if(ER.rm) f.style.setProperty('--p',1); else { var t2=false; var up=function(){t2=false;var r=tl.getBoundingClientRect(),v=innerHeight*.6;f.style.setProperty('--p',Math.max(0,Math.min(1,(v-r.top)/r.height)).toFixed(3));}; addEventListener('scroll',function(){if(!t2){t2=true;requestAnimationFrame(up);}},{passive:true}); up(); } }
  /* project viewer tabs */
  var pv=document.querySelector('.pviewer'); if(!pv) return;
  var tabs=[].slice.call(pv.querySelectorAll('.ptab')), panes=[].slice.call(pv.querySelectorAll('.pane')), cur=0, timer=null, DUR=7000, visible=false;
  function show(i,focus){cur=(i+tabs.length)%tabs.length;tabs.forEach(function(t,k){var on=k===cur;t.classList.toggle('on',on);t.setAttribute('aria-selected',on?'true':'false');t.tabIndex=on?0:-1;});
    panes.forEach(function(p,k){p.classList.toggle('on',k===cur);});
    var bar=tabs[cur].querySelector('.pt-bar'); if(bar){bar.style.animation='none';void bar.offsetWidth;bar.style.animation='';}
    if(focus)tabs[cur].focus(); schedule();}
  function schedule(){clearTimeout(timer); if(ER.rm||!visible||pv.classList.contains('paused')||window.innerWidth<=860) return; timer=setTimeout(function(){show(cur+1);},DUR);}
  tabs.forEach(function(t,k){t.addEventListener('click',function(){show(k);});
    t.addEventListener('keydown',function(e){var d=0;if(e.key==='ArrowDown')d=1;if(e.key==='ArrowUp')d=-1;if(d){e.preventDefault();show(cur+d,true);}});});
  pv.addEventListener('pointerenter',function(){pv.classList.add('paused');clearTimeout(timer);});
  pv.addEventListener('pointerleave',function(){pv.classList.remove('paused');schedule();});
  pv.addEventListener('focusin',function(){pv.classList.add('paused');clearTimeout(timer);});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){visible=es[0].isIntersecting;schedule();},{threshold:.35}).observe(pv);}
  pv.style.setProperty('--dur',DUR+'ms');
  window.ER.showProject=show;
})();
