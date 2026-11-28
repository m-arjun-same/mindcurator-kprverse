/* MindCurator Studio — own code. GSAP 3.10.4 + ScrollTrigger, vendored locally.
   Loader → drawer → scramble reveals → header invert → case fan → panorama scrub + drag. */
(function () {
  'use strict';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* ---------- loader ---------- */
  var loader = document.getElementById('loader');
  var pctEl = loader.querySelector('.loader-pct');
  function finishLoader() { loader.classList.add('done'); setTimeout(function () { loader.remove(); }, 900); }
  if (reduced || !hasGsap) {
    pctEl.textContent = 'LOADING - 100%';
    finishLoader();
  } else {
    var prog = { v: 0 };
    gsap.to(prog, {
      v: 100, duration: 2.6, ease: 'power2.inOut',
      onUpdate: function () { pctEl.textContent = 'LOADING - ' + String(Math.round(prog.v)).padStart(2, '0') + '%'; },
      onComplete: finishLoader
    });
  }

  /* ---------- drawer ---------- */
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('drawerScrim');
  var burger = document.getElementById('burgerBtn');
  function setDrawer(open) {
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () { setDrawer(!drawer.classList.contains('open')); });
  document.getElementById('drawerClose').addEventListener('click', function () { setDrawer(false); });
  scrim.addEventListener('click', function () { setDrawer(false); });
  drawer.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setDrawer(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setDrawer(false); });

  /* ---------- audio toggle (decorative; no audio shipped) ---------- */
  var audioBtn = document.getElementById('audioBtn');
  var audioOn = false;
  audioBtn.addEventListener('click', function () {
    audioOn = !audioOn;
    audioBtn.style.opacity = audioOn ? '1' : '.55';
    var l = document.querySelector('.loader-audio');
    if (l) l.textContent = audioOn ? 'AUDIO ON' : 'AUDIO OFF';
  });
  audioBtn.style.opacity = '.55';

  /* ---------- scramble reveal ---------- */
  var CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/_';
  function scramble(el, done) {
    var final = el.dataset.final || el.textContent;
    el.dataset.final = final;
    var frame = 0, total = 14 + final.length;
    (function tick() {
      var out = '';
      for (var i = 0; i < final.length; i++) {
        var revealAt = i + 2;
        if (frame > revealAt + 8) out += final[i];
        else if (frame > revealAt) out += CHARS[Math.floor(Math.random() * CHARS.length)];
        else out += final[i] === ' ' ? ' ' : CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      el.textContent = out;
      frame++;
      if (frame < total) requestAnimationFrame(tick);
      else { el.textContent = final; if (done) done(); }
    })();
  }
  function bindScramble(el) {
    if (reduced || !('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { scramble(el); io.unobserve(el); }
      });
    }, { threshold: 0.35 });
    io.observe(el);
  }
  document.querySelectorAll('[data-scramble]').forEach(bindScramble);

  /* ---------- header invert + nav current ---------- */
  var headLinks = Array.prototype.slice.call(document.querySelectorAll('.head-nav a'));
  function setHeader(mode) { document.body.setAttribute('data-header', mode); }
  function setCurrent(id) {
    headLinks.forEach(function (a) { a.classList.toggle('current', a.dataset.nav === id); });
  }
  if (hasGsap && window.ScrollTrigger && !reduced) {
    document.querySelectorAll('[data-header]').forEach(function (sec) {
      ScrollTrigger.create({
        trigger: sec, start: 'top 70px', end: 'bottom 70px',
        onToggle: function (self) { if (self.isActive) setHeader(sec.dataset.header); }
      });
    });
    ['cases', 'services', 'process', 'pricing'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      ScrollTrigger.create({
        trigger: el, start: 'top 50%', end: 'bottom 50%',
        onToggle: function (self) { if (self.isActive) setCurrent(id); }
      });
    });
  }

  /* ---------- hero parallax ---------- */
  if (hasGsap && window.ScrollTrigger && !reduced) {
    gsap.to('.hero-media img', {
      yPercent: 12, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.from('.hero-line', {
      yPercent: 110, stagger: 0.12, duration: 1, ease: 'power3.out', delay: 2.7
    });
  }

  /* ---------- white slit wipes between dark/light sections ---------- */
  if (hasGsap && window.ScrollTrigger && !reduced) {
    gsap.utils.toArray('.s001, .work-intro, .cta').forEach(function (sec) {
      gsap.from(sec, {
        clipPath: 'inset(0 0 100% 0)', ease: 'power2.out', duration: 1,
        scrollTrigger: { trigger: sec, start: 'top 85%' }
      });
    });
  }

  /* ---------- case fan: arc → fold shut into a split card ---------- */
  var fanStage = document.getElementById('fanStage');
  var fanCards = Array.prototype.slice.call(fanStage.querySelectorAll('.fan-card'));
  function fanPose(p) {
    // p: 0 = open arc, 1 = folded shut
    fanCards.forEach(function (card, i) {
      var c = i - 2; // -2..2
      var rot = c * 16 * (1 - p);
      var x = c * 150 * (1 - p);
      var y = Math.abs(c) * 26 * (1 - p) + (p > 0.6 ? (i % 2 === 0 ? -14 : 14) * (p - 0.6) / 0.4 : 0);
      var s = 1 - p * 0.12;
      card.style.transform = 'translateX(' + x + 'px) translateY(' + y + 'px) rotate(' + rot + 'deg) scale(' + s + ')';
      card.style.zIndex = String(10 - Math.abs(c));
      card.style.opacity = String(1 - Math.max(0, p - 0.85) * 6 * (Math.abs(c) === 2 ? 1 : 0));
    });
  }
  fanPose(0);
  if (hasGsap && window.ScrollTrigger && !reduced) {
    ScrollTrigger.create({
      trigger: '#cases', start: 'top 70%', end: 'bottom 30%', scrub: 0.6,
      onUpdate: function (self) { fanPose(self.progress); }
    });
  }

  /* ---------- panoramas: scroll-pan + drag ---------- */
  document.querySelectorAll('.pano').forEach(function (sec) {
    var track = sec.querySelector('[data-pano]');
    var hold = sec.querySelector('.pano-hold');
    var drag = 0, dragging = false, startX = 0, startDrag = 0, progress = 0;
    function maxShift() { return Math.max(0, track.scrollWidth - window.innerWidth); }
    function apply() {
      var x = -(progress * maxShift()) + drag;
      x = Math.min(40, Math.max(-maxShift() - 40, x));
      track.style.transform = 'translate3d(' + x + 'px,0,0)';
    }
    function enableDrag(on) {
      dragging = on;
      track.classList.toggle('dragging', on);
      hold.textContent = on ? 'PANNING' : 'CLICK & HOLD';
    }
    hold.addEventListener('pointerdown', function (e) {
      startX = e.clientX; startDrag = drag; enableDrag(true); hold.setPointerCapture(e.pointerId);
    });
    hold.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      drag = startDrag + (e.clientX - startX);
      apply();
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) {
      hold.addEventListener(ev, function () { enableDrag(false); });
    });
    track.addEventListener('pointerdown', function (e) {
      if (e.target.closest('a, button')) return;
      startX = e.clientX; startDrag = drag; enableDrag(true);
    });
    window.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      drag = startDrag + (e.clientX - startX);
      apply();
    });
    window.addEventListener('pointerup', function () { if (dragging) enableDrag(false); });
    if (hasGsap && window.ScrollTrigger && !reduced) {
      gsap.to(sec, {
        ease: 'none',
        scrollTrigger: {
          trigger: sec, start: 'top top', end: '+=180%',
          pin: true, scrub: 0.6,
          onUpdate: function (self) { progress = self.progress; apply(); }
        }
      });
    }
    window.addEventListener('resize', apply);
    apply();
  });

  /* ---------- showreel play ---------- */
  var reel = document.querySelector('.card-showreel video');
  var playBtn = document.querySelector('.card-play');
  if (reel && playBtn) {
    playBtn.addEventListener('click', function () {
      if (reel.paused) { reel.play(); playBtn.textContent = '❚❚'; }
      else { reel.pause(); playBtn.textContent = '▶'; }
    });
  }

  /* ---------- smooth anchor offset for fixed header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    });
  });
})();
