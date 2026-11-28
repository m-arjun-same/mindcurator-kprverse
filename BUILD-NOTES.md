# MindCurator Studio × KPRVerse — BUILD NOTES (own code, 2026-11-28)
Location: `~/workspace/mindcurator-kprverse/` — index.html + main.css + main.js + assets/
NOT pushed (no repo named). No Space created. Total size: **24 MB**.

## Reference → theme mapping
Reference: KPRVerse home (live probe 2026-11-28 19:01–19:14 IST, spec in
`~/workspace/kprverse-spec.md`). Theme: MindCurator Studio (verified content in
`~/workspace/mindcurator-theme.md`). Every section follows the probe's scroll order:
loader → hero → 001 STUDIO → 002 → 003 → interlude → work intro → 004 CASES →
001 SERVICES panorama → 002 PROCESS panorama → 003 PRICING panorama → final CTA → footer.
Frame (~20px inset, rounded), left rail 85px (burger top, mark mid, equaliser bottom),
header inverts per section (dark/light), nav square bullet on current section.

## Content decisions
- All copy verbatim from the theme file where quoted (hero line, About, promise,
  5 services, 5 case headlines, 7 process steps, pricing, subscription).
- Subscription: monthly, **amount quoted per client — no fixed price anywhere**.
  Only money figures on the whole site: ₹10,000 (as `&#8377;10,000`, heading + India card)
  and $249 (heading + foreign card). Verified by grep + jsdom test.
- Malgudi case stat uses open hours (7:30–10:30) instead of the ₹35 filter-coffee
  price from the original code, so the site carries no money figure other than
  ₹10,000 / $249.
- No wallet, sign-in, mint, console, or any web3 flow. "LET'S CHAT" is a mailto.
- Footer wordmark MINDCURATOR; drawer STORY link carries lime highlight + "PAGE 001"
  exactly as the reference's STORY link did.

## Fonts (substitution — documented)
KPR's ABC Whyte / Hexaframe CF are NOT taken from the mirror. Self-hosted Google
woff2 (latin only, in assets/fonts/fonts.css): Archivo 500/700/800/900 for the heavy
condensed headings (font-stretch 125% for the expanded feel), IBM Plex Mono 400/500/600
for labels/HUD, Inter 400/500/600 for body. Note: Google served the variable font file
for each weight (identical md5 per family) — weight is selected from the variable
axis, which is standard Google Fonts behaviour. ₹ (U+20B9) is outside the latin
unicode-range, so it falls back to a system font — visually fine.

## Motion (own code, GSAP 3.10.4 + ScrollTrigger vendored in assets/vendor/)
Loader % counter (2.6s, white screen, clears itself), scramble/glitch heading reveals,
hero parallax + staggered line entrance, white slit wipes into light sections,
header invert + nav bullet via ScrollTrigger, case fan (arc of 5 cards, scrub-folds
shut into a split card), 3 pinned panoramas (scroll-pan + CLICK & HOLD drag-pan).
Reduced-motion: loader instant, no scrub/scramble/pinning; drawer, showreel and
anchors still work. The 004 fan is a CSS/JS arc, not a 3D WebGL carousel — the
reference's true 3D fan was not rebuilt (no Three.js in this build, by design).

## Media (MindCurator's OWN, extracted from git history)
`cd ~/workspace/ebuka-photography && git show fe76bcf:assets/<file>` — hero-dog.webp
(hero full-bleed), cafe-poster.jpg / cafe.mp4 (showreel), chip1/2/3.jpg (cards +
panorama backdrops), citypaws-stat.webp (interlude), maguva-poster.jpg (002),
malgudi-stat.jpg (003), mayuri-poster.jpg (work intro), cafe-stat.jpg (pricing
backdrop), maguva-stat.jpg / citypaws-stat.webp (CTA images). All 5 case videos
are in assets/ but only cafe.mp4 is wired (showreel); the other four are present
for future use. No KPRVerse image / GLB / font / JS used — nothing from
~/workspace/kprverse-mirror/.

## Verification (jsdom, /tmp/mc-test/test.js) — 22 PASS, 0 FAIL
- node --check main.js OK.
- Section order exact (11 sections, hero → CTA); nav labels exact
  PROJECTS/SERVICES/PROCESS/PRICING; drawer 6 links; hero 3 lines.
- 5 case cards with names + live case-site links; 7 process steps; 5 services;
  6 pricing cards; trusted-by 8; footer wordmark + email + WhatsApp + IG.
- 0 missing local refs (23 refs); 0 external runtime refs (only IG / WhatsApp /
  case-site links).
- 0 KPR traces in site files (grep: Kai, Keepers, Prisma, Animus, New Eden, KPR,
  OpenSea, Discord, Twitter, wallet, mint — clean). One fix during verification:
  "KPRVerse" in the CSS/JS header comments was removed.
- Money: only ₹10,000 and $249; subscription "quoted per client" only.
- Reduced-motion jsdom run: loader removed, drawer opens + closes.
- Test file kept at /tmp/mc-test/test.js (ephemeral; re-run with `node /tmp/mc-test/test.js`).

## Open gaps / not verified
- Mobile 390px layout — cloud browser cannot resize; CSS has a ≤900px breakpoint
  (rail hidden, stacked cards, 2-col stats) but it is unprobed on a real phone.
- No live-browser probe of this build (desktop or mobile) — parent to probe after push.
- Panorama drag + fan fold verified only by code inspection + jsdom structure, not
  by a live scroll test. Scramble uses random chars — visual check pending.
- Loader is 2.6s (reference ~10s) — deliberate, for usability.
- Audio toggle is decorative (no audio shipped); loader says "AUDIO OFF" as in the
  reference.
