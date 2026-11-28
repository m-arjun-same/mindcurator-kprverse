/* MindCurator Studio × KPRVerse — REBUILD v2, own code.
   GSAP 3.10.4 + ScrollTrigger vendored. All motion degrades gracefully
   (no GSAP / reduced motion => static final states, everything readable). */
(function () {
  'use strict';
  var RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined';
  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- LOADER ---------- */
  var loader = $('#loader');
  var loaderPct = $('#loaderPct');
  var loaderBar = $('#loaderBar');
  function loaderDone() {
    if (!loader) return;
    loader.classList.add('done');
    setTimeout(function () { if (loader.parentNode) loader.parentNode.removeChild(loader); }, 700);
    $$('.hero .scr').forEach(scramble);
  }
  if (loader) {
    if (RM) {
      loaderPct.textContent = 'LOADING - 100%';
      loaderBar.style.width = '100%';
      loaderDone();
    } else {
      var t0 = performance.now(), DUR = 2200;
      (function tick(t) {
        var p = Math.min(1, (t - t0) / DUR);
        var n = Math.round(p * 100);
        loaderPct.textContent = 'LOADING - ' + String(n).padStart(2, '0') + '%';
        loaderBar.style.width = (p * 100).toFixed(1) + '%';
        if (p < 1) requestAnimationFrame(tick); else loaderDone();
      })(t0);
    }
    var snd = $('#loaderSound'), sndTxt = $('#loaderSoundTxt');
    if (snd) snd.addEventListener('click', function () {
      sndTxt.textContent = sndTxt.textContent.indexOf('ENABLE') !== -1 ? 'SOUND ON' : 'CLICK TO ENABLE SOUND';
    });
  }

  /* ---------- SCRAMBLE (deterministic, settles EXACTLY in <=1.2s) ---------- */
  var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@/';
  function scramble(el) {
    var final = el.getAttribute('data-final') || el.textContent;
    if (RM) { el.textContent = final; return; }
    var len = final.length, dur = 1100, start = performance.now();
    var seed = 7;
    for (var i = 0; i < final.length; i++) seed = (seed * 31 + final.charCodeAt(i)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    function tick(now) {
      var p = Math.min(1, (now - start) / dur);
      var reveal = Math.floor(p * len), out = '';
      for (var j = 0; j < len; j++) {
        if (j < reveal || final[j] === ' ') out += final[j];
        else out += GLYPHS[Math.floor(rnd() * GLYPHS.length)];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = final; /* exact rest state, never gibberish */
    }
    requestAnimationFrame(tick);
  }
  if ('IntersectionObserver' in window && !RM) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { scramble(en.target); so.unobserve(en.target); }
      });
    }, { threshold: 0.4 });
    $$('.scr').forEach(function (el) { if (!el.closest('.hero')) so.observe(el); });
  } else {
    $$('.scr').forEach(function (el) { el.textContent = el.getAttribute('data-final') || el.textContent; });
  }

  /* ---------- HEADER INVERSION (geometry — no wordmark override) ---------- */
  var head = $('#siteHead'), rail = $('#rail');
  var themed = $$('[data-theme]');
  var lastTheme = 'dark';
  function updateHeader() {
    var y = 40, theme = lastTheme;
    for (var i = 0; i < themed.length; i++) {
      var r = themed[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { theme = themed[i].getAttribute('data-theme'); break; }
    }
    lastTheme = theme;
    if (head) head.setAttribute('data-theme', theme);
    if (rail) rail.setAttribute('data-theme', theme);
  }
  var ticking = false;
  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(function () { updateHeader(); ticking = false; });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateHeader);
  updateHeader();

  /* ---------- DRAWER ---------- */
  var drawer = $('#drawer');
  function openDrawer() { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  $('#railBurger').addEventListener('click', openDrawer);
  $('#drawerClose').addEventListener('click', closeDrawer);
  $$('.drawer-link', drawer).forEach(function (a) { a.addEventListener('click', closeDrawer); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  /* ---------- TRAILER (001 showreel) ---------- */
  var vid = $('#trailerVideo'), playBtn = $('#trailerPlay');
  if (vid && playBtn) {
    playBtn.addEventListener('click', function () {
      if (vid.paused) { vid.play(); playBtn.style.opacity = '0'; playBtn.style.pointerEvents = 'none'; }
    });
    vid.addEventListener('click', function () {
      vid.pause(); playBtn.style.opacity = '1'; playBtn.style.pointerEvents = 'auto';
    });
    vid.addEventListener('pause', function () { playBtn.style.opacity = '1'; playBtn.style.pointerEvents = 'auto'; });
  }

  /* ---------- HUD COUNTER (002) ---------- */
  var hudNum = $('#hudNum');
  var hudDone = false;
  function runHud() {
    if (hudDone || !hudNum) return;
    hudDone = true;
    if (RM) { hudNum.textContent = '100'; return; }
    var s = performance.now();
    (function tick(t) {
      var p = Math.min(1, (t - s) / 2000);
      hudNum.textContent = String(Math.round(p * 100)).padStart(2, '0');
      if (p < 1) requestAnimationFrame(tick);
    })(s);
  }
  if ('IntersectionObserver' in window) {
    var ho = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { runHud(); ho.disconnect(); } });
    }, { threshold: 0.3 });
    var sp = $('#storyPano');
    if (sp) ho.observe(sp);
  }

  /* ---------- 002/003 CROSSFADE (one peach panorama) ---------- */
  var story002 = $('.story-002'), story003 = $('.story-003'), storyImg = $('.story-img');
  function storyScrub(p) {
    var a = Math.max(0, Math.min(1, (p - 0.32) / 0.22)); /* 002 out */
    var b = Math.max(0, Math.min(1, (p - 0.45) / 0.22)); /* 003 in  */
    if (story002) { story002.style.opacity = (1 - a).toFixed(2); story002.style.transform = 'translateY(' + (-a * 40) + 'px)'; }
    if (story003) { story003.style.opacity = b.toFixed(2); story003.style.transform = 'translateY(' + ((1 - b) * 40) + 'px)'; }
    if (storyImg) storyImg.style.transform = 'scale(' + (1.08 - p * 0.08).toFixed(3) + ')';
  }
  if (hasGSAP && !RM) {
    gsap.to({}, {
      scrollTrigger: { trigger: '#storyPano', start: 'top top', end: 'bottom bottom', scrub: true,
        onUpdate: function (self) { storyScrub(self.progress); } }
    });
  } else { storyScrub(0); if (story003) story003.style.opacity = '1'; }

  /* ---------- 004 FAN (image-only arc, folds shut) ---------- */
  var fan = $('#fan');
  var fanCards = fan ? $$('.fan-card', fan) : [];
  function layoutFan(fold, rot) {
    var n = fanCards.length, mid = (n - 1) / 2;
    fanCards.forEach(function (card, i) {
      var d = i - mid;
      var x = d * 108 * (1 - fold);
      var y = Math.pow(Math.abs(d), 2) * 6 * (1 - fold * 0.6);
      var a = d * 4 * (1 - fold) + rot;
      var s = 1 - Math.abs(d) * 0.055 + fold * 0.03;
      var o = 1 - Math.abs(d) * 0.07;
      card.style.transform = 'translate(-50%,-50%) translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + a.toFixed(2) + 'deg) scale(' + s.toFixed(3) + ')';
      card.style.opacity = o.toFixed(2);
      card.style.zIndex = String(20 - Math.abs(d));
    });
  }
  layoutFan(0, 0);
  if (hasGSAP && !RM) {
    gsap.to({}, {
      scrollTrigger: { trigger: '#fanBand', start: 'top bottom', end: 'bottom top', scrub: true,
        onUpdate: function (self) { var p = self.progress; layoutFan(p * 0.85, (p - 0.5) * 12); } }
    });
  }

  /* ---------- PANORAMAS ---------- */
  var MASK_START = 'inset(14% 8% 14% 8% round 120px)';
  var MASK_END = 'inset(0% 0% 0% 0% round 0px)';
  $$('.pano').forEach(function (pano) {
    var mask = $('.pano-mask', pano);
    var img = $('.pano-img', pano);
    var ring = $('.pano-ring', pano);
    var chips = $$('.chip', pano);
    var dragX = 0, dragging = false, dragStartX = 0, dragStartVal = 0, lastP = 0;

    function applyImg(p) {
      lastP = p;
      var zoom = 1.15 - 0.15 * p;
      var pan = -p * 380 + dragX;
      img.style.transform = 'translate(calc(-50% + ' + pan.toFixed(0) + 'px), -50%) scale(' + zoom.toFixed(3) + ')';
    }
    function applyChips(p) {
      if (!chips.length) return;
      var maxStart = Math.max(0, chips.length - 3);
      var start = Math.min(maxStart, Math.floor(p * (maxStart + 1)));
      chips.forEach(function (c, i) { c.classList.toggle('on', i >= start && i < start + 3); });
    }
    applyImg(0); applyChips(0);

    if (hasGSAP && !RM) {
      gsap.fromTo(mask, { clipPath: MASK_START }, {
        clipPath: MASK_END, ease: 'none',
        scrollTrigger: { trigger: pano, start: 'top top', end: 'bottom bottom', scrub: true,
          onUpdate: function (self) { applyImg(self.progress); applyChips(self.progress); } }
      });
    }

    /* ring: follows pointer, contained in the pano, hidden over text */
    function ringPos(e) {
      var r = mask.getBoundingClientRect();
      var x = Math.max(60, Math.min(r.width - 60, e.clientX - r.left + 28));
      var y = Math.max(60, Math.min(r.height - 60, e.clientY - r.top + 28));
      ring.style.left = x + 'px'; ring.style.top = y + 'px';
    }
    mask.addEventListener('pointermove', function (e) {
      if (!dragging) ringPos(e);
      ring.classList.add('show');
      if (dragging) {
        dragX = Math.max(-200, Math.min(200, dragStartVal + (e.clientX - dragStartX)));
        applyImg(lastP);
      }
    });
    mask.addEventListener('pointerleave', function () { ring.classList.remove('show'); dragging = false; });
    mask.addEventListener('pointerdown', function (e) {
      dragging = true; dragStartX = e.clientX; dragStartVal = dragX; ringPos(e);
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    $$('.pano-head, .pano-label, .pano-chips', pano).forEach(function (t) {
      t.addEventListener('pointerover', function () { ring.classList.add('hide-text'); });
      t.addEventListener('pointerout', function () { ring.classList.remove('hide-text'); });
    });
  });

  updateHeader();
})();
