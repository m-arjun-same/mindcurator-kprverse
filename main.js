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

  /* ---------- HUD counter: 0 → 100% when the 002 section enters view ---------- */
  var hudNum = document.getElementById('hudNum');
  if (hudNum) {
    var hudDone = false;
    var hudTarget = document.querySelector('.p002');
    function hudRun() {
      if (hudDone) return;
      hudDone = true;
      if (reduced || !hasGsap) { hudNum.textContent = '100'; return; }
      var o = { v: 0 };
      gsap.to(o, {
        v: 100, duration: 2, ease: 'power1.out',
        onUpdate: function () { hudNum.textContent = String(Math.round(o.v)).padStart(2, '0'); },
        onComplete: function () { hudNum.textContent = '100'; }
      });
    }
    if ('IntersectionObserver' in window && hudTarget) {
      var hudIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { hudRun(); hudIO.disconnect(); } });
      }, { threshold: 0.35 });
      hudIO.observe(hudTarget);
    } else { hudRun(); }
  }

  /* ---------- header invert + nav current ----------
     Geometry-based, not per-section ScrollTrigger toggles: the old scheme
     failed two ways — (a) pinned panoramas' triggers fired in the wrong
     order against the pin, leaving black text on dark photos; (b) the
     footer's top can never reach the old 'top 70px' start line at max
     scroll (footer bottom sits at the document end), so its trigger never
     fired and black nav text vanished on the black footer. Now the header
     reads whichever section is actually under its 70px band (sampled at
     y=35, where the nav text sits), with one explicit override: the black
     footer forces white header text ('dark' mode). The CTA is a LIGHT
     section, so its own data-header="light" (black header) governs the
     whole CTA crossing — there is deliberately NO wordmark override:
     round 1 forced the header WHITE while the black MINDCURATOR wordmark
     was under the header, and white nav text vanished in the white gaps
     between the black glyphs. Black header throughout the CTA. */
  var headLinks = Array.prototype.slice.call(document.querySelectorAll('.head-nav a'));
  function setHeader(mode) { document.body.setAttribute('data-header', mode); }
  function setCurrent(id) {
    headLinks.forEach(function (a) { a.classList.toggle('current', a.dataset.nav === id); });
  }
  var footEl = document.querySelector('.foot');
  var headerSections = Array.prototype.slice.call(document.querySelectorAll('[data-header]'))
    .filter(function (el) { return el !== document.body; });
  function updateHeader() {
    var y = 35; /* mid-height of the 70px fixed header — where the nav text sits */
    var mode = null;
    headerSections.forEach(function (sec) {
      var r = sec.getBoundingClientRect();
      if (r.top <= y && r.bottom >= y) mode = sec.dataset.header;
    });
    if (footEl) {
      var fr = footEl.getBoundingClientRect();
      if (fr.top <= y && fr.bottom >= y) mode = 'dark'; /* black footer: white header, always */
    }
    if (mode) setHeader(mode);
  }
  var headTicking = false;
  function onScrollHeader() {
    if (headTicking) return;
    headTicking = true;
    requestAnimationFrame(function () { updateHeader(); headTicking = false; });
  }
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  window.addEventListener('resize', onScrollHeader);
  if (hasGsap && window.ScrollTrigger) ScrollTrigger.addEventListener('refresh', updateHeader);
  updateHeader();
  if (hasGsap && window.ScrollTrigger && !reduced) {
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
  /* follower scroll guard: one sync fn per pano, run on scroll (rAF) */
  var panoHoldSyncs = [];
  var holdSyncTicking = false;
  function syncPanoHolds() { panoHoldSyncs.forEach(function (fn) { fn(); }); }
  window.addEventListener('scroll', function () {
    if (holdSyncTicking) return;
    holdSyncTicking = true;
    requestAnimationFrame(function () { syncPanoHolds(); holdSyncTicking = false; });
  }, { passive: true });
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
    /* CLICK & HOLD follower — contained, never viewport-fixed, never above
       the header. (i) It is position:absolute inside its .pano, and .pano
       has overflow:hidden + isolation:isolate, so it physically cannot
       leave the pano box; its z-index (3) sits far below the fixed header
       (105), so even at the pano's top edge the header paints over it.
       Its position is clamped to the pano rect (44px = half its 88px
       diameter). (ii) It hides whenever the cursor — or the follower's own
       centre, which sits +28px down-right of the cursor — is over heading
       or card text (.pano-head / .pano-card), and shows again over empty
       photo. (iii) It also hides on pointerleave and whenever its pano
       scrolls out of the viewport, so no stale follower can persist
       across views (e.g. at the Cases boundary). Dragging keeps it
       visible: it is the drag handle while panning. Rests at 50%/70%
       until first move. */
    function setHoldHidden(hidden) {
      hold.classList.toggle('pano-hold--hidden', hidden);
    }
    function holdOverText(e) {
      var t = e.target;
      if (t && t.closest && t.closest('.pano-card, .pano-head')) return true;
      if (document.elementsFromPoint) {
        var r = sec.getBoundingClientRect();
        var hx = parseFloat(hold.style.left) || 0;
        var hy = parseFloat(hold.style.top) || 0;
        var els = document.elementsFromPoint(r.left + hx, r.top + hy) || [];
        for (var i = 0; i < els.length; i++) {
          if (els[i] === hold) continue;
          return !!(els[i].closest && els[i].closest('.pano-card, .pano-head'));
        }
      }
      return false;
    }
    function moveHold(e) {
      var r = sec.getBoundingClientRect();
      var hx = Math.min(Math.max(e.clientX - r.left + 28, 44), Math.max(44, r.width - 44));
      var hy = Math.min(Math.max(e.clientY - r.top + 28, 44), Math.max(44, r.height - 44));
      hold.style.left = hx + 'px';
      hold.style.top = hy + 'px';
      if (!dragging) setHoldHidden(holdOverText(e));
    }
    sec.addEventListener('pointermove', moveHold);
    sec.addEventListener('pointerenter', moveHold);
    sec.addEventListener('pointerleave', function () { setHoldHidden(true); });
    /* scroll guard: a follower whose pano has left the viewport hides */
    panoHoldSyncs.push(function () {
      var r = sec.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) setHoldHidden(true);
    });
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
  syncPanoHolds(); /* offscreen panos' followers start hidden */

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
