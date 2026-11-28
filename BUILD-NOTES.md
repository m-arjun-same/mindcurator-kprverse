# MindCurator Studio × KPRVerse — BUILD NOTES (REBUILD v2, own code, 2026-11-28)
Location: `~/workspace/mindcurator-kprverse/` — index.html + main.css + main.js + assets/
Live: https://m-arjun-same.github.io/mindcurator-kprverse/ (repo m-arjun-same/mindcurator-kprverse, main)

## Why v2
Buddy rejected v1 (19:35 IST): "it doesnt matches the reference i asked exact ui" + "100% exact match".
Side-by-side comparison probe (19:35–19:43 IST, 1919×998) verdict: v1 kept only rough
section order. v2 is a from-scratch rewrite to the comparison's exact geometry (below),
not a patch. Fix rounds v2 (365aed0) and v3 (7326d1b) are superseded — their fixes
(header inversion, HUD counter, numbering, drawer email, follower) are re-implemented
in v2's geometry.

## Reference geometry (1919×998, from the comparison)
- Palette: white #FFFFFF, ink #050505, lavender #968ADF, dusty purple hero #544D7E,
  peach #D6A584. NO LIME anywhere (#C6FF00 deleted: play button is a white outline ring,
  drawer STORY highlight is white, no lime numbers anywhere).
- Fonts: display = **Orbitron Bold/Black** (Google, self-hosted woff2 in assets/fonts/ —
  its angled/chamfered letterforms are the closest obtainable to the reference's custom
  chamfered display face; substitution documented, not claimed as the reference face).
  Mono = IBM Plex Mono 10–13px uppercase wide-tracked (labels/HUD). Body = Inter.
  Headings all caps, tight tracking/leading. ₹ (U+20B9) falls back to a system font.
- Loader (plain white): one thin black progress line ~1150px centred at y~480;
  "LOADING - NN%" mono far left (x~40, y~470); "MINDCURATORSTUDIO.COM" mono far right;
  "CLICK TO ENABLE SOUND" bottom-centre with a ~35px ring icon (decorative, no audio).
  Clears itself (~2.2s count; reference ~10s, deliberate).
- Frame + header + rail: ~20px inset frame, thin 1px hairline, subtle. Header TRANSPARENT,
  no solid bar, no bottom hairline, no double border. Nav centred, plain, NO ■ marker.
  CTA top-right: white pill ~100×50, chamfered BOTTOM-LEFT corner only, "LET'S CHAT"
  (mailto). Header inverts per section via geometry (reads the section under the 70px
  header band) — CTA is a light section so the header is BLACK throughout it (v3's
  backwards white-forcing override is gone). Left rail ~85px: burger top, THIN crosshair
  mark ~30px mid-rail, bottom = 3 small dots (not an equaliser). Content starts after
  the rail (x~135).
- Hero: full-bleed painted portrait (generated original, dusty purple). Intro paragraph
  top-left x~130 y~115, ~320px, 3 lines, 17px (hero line verbatim). Headline STAGGERED
  DIAGONALLY: "WEBSITES" x~710, "PEOPLE" x~855, "REMEMBER." x~170, each ~170px,
  y~435–950. NO number labels, NO "SCROLL ∨".
- 001 white: label "001 ■ STUDIO"; headline 2 lines ~70px, x~135–1000, y~120–285.
  Body NARROW ~260px at bottom-left (x~135, y~845–925, 18px, 3 lines — About text
  trimmed to fit). THREE scattered cards: small ~285×160 at left (chip1, folded corner);
  centre-bottom character card ~390×410 (maguva poster); tall trailer card ~550×815 at
  right (cafe.mp4, thin WHITE OUTLINE circular play button ~60px bottom-left).
  Trusted-by (8 names) as ONE small mono line under the body column, 2 lines max.
- 002 + 003: ONE painted peach/orange mountain-cloud panorama (generated original)
  serves both. 002 headline TOP-LEFT (x~140–1130, y~125–295, ~58px, 3 lines, white):
  "MAKING GOOD BRANDS GREAT WITH DESIGN". 003 SAME image, headline BOTTOM-RIGHT
  (x~690–1670, y~700–955, ~60px, 4 lines, "003" label above): "THE DIFFERENCE BETWEEN
  GOOD AND GREAT IS IN THE WEBSITE." HUD multi-line mono TOP-RIGHT (~10px, y~135):
  "//INITIALIZING STUDIO... [NN%]" (counter 00→100 on entry, holds 100%) +
  "PROJECTS_SHIPPED 20+ CITIES_SERVED 5 COUNTRIES 2". Bottom-right: "17.3850° N,
  78.4867° E" (Hyderabad, real) + "20+ SITES".
- Interlude (was missing in v1): tall dark crystal/shard shape centre (~960px wide)
  with the mark at centre, purple crystal panel with ruler lines at right, then a
  3-COLUMN grid: left giant cropped black glyphs "20+" (~280×800px); centre large
  rounded-corner (~40px) lavender portrait ~875×810 (generated original); right column
  split — top "■ OUR CRAFT" with small image + ruler lines, bottom "■ THE WORK" with
  close-up image ~420×335.
- 004 collection: TOP BAND — left "004 / 5 CASE STUDIES. 20+ WEBSITES SHIPPED." ~70px,
  2 lines; centre label "■ SELECTED WORK"; paragraph RIGHT (~19px) as prose carrying
  all five case stats. LAVENDER band: fan of IMAGE-ONLY portrait cards in a WIDE arc
  (~1450px, centre pair ~300×430, sides smaller/faded, chamfered bottom corners, FLAT,
  shadowless, NO text on cards, ▼ top-centre, ▲ bottom-centre). 13 cards: 5 case
  posters + 5 stat images + hero-dog + interlude portrait + hero painting; each links
  to its case site (no visible text). NO white intro band, NO dashed line, NO
  highlights strip, NO fan text blocks.
- Three panoramas (true full-bleed, NOT pan strips): each enters/exits through a WAVY
  ORGANIC MASK (clip-path inset with rounded corners, expanding to full-bleed via
  GSAP scrub), SLOW ZOOM on scroll (scale ~1.15→1, pinned scrub). BOTTOM-CENTRE label
  (mono 12px, y~835) + CENTRED headline ~30px, 3 lines, y~875–960. THIN ~100px white
  ring "CLICK & HOLD" at viewport centre — the drag/pan control, contained in its
  pano, hidden over text. Detail content as a BOTTOM ROW of small mono chips advancing
  with scroll (5 services / 7 steps / 6 pricing cards incl. subscription). No 70% dark
  overlay — subtle bottom gradient only.
- Final CTA (white): wordmark "MINDCURATOR" ~250px tall spanning ~1620px (Orbitron
  200px) in the display face. THREE image cards of VARIED sizes OVERLAPPING the
  letters: large ~485×470 centre, tall ~195×415 right, wide ~360×190 bottom. Left:
  "■ LET'S CHAT" + question line bottom-left (hero line verbatim, 2 lines, 19px) +
  two small mono links "BOOK A CALL →" (mailto) and "WHATSAPP →".
- Footer (black): 4 columns divided by hairlines; headings at TOP, links at BOTTOM
  (~225px gap). Col 1 console stats; col 2 DISCOVER MORE (6 links, 16px); col 3 JOIN
  THE CONVERSATION (Instagram, WhatsApp); col 4 MORE DETAILS (email, WhatsApp) +
  OUTLINED button ~235×50 chamfered BOTTOM-RIGHT: "BOOK A CALL" (mailto). Wordmark
  "MINDCURATOR" FULLY VISIBLE with a bottom bar BELOW it: "EN" left, "© 2026
  MindCurator Studio · Hyderabad" right.
- Motion: GSAP 3.10.4 + ScrollTrigger vendored. Scramble SETTLES CLEANLY and FAST
  (≤1.2s, deterministic seeded, final textContent set exactly — v1 left gibberish at
  rest, never again). Pinned scroll sequences, wavy masks, panorama zoom, fan
  rotation/fold. Reduced-motion respected. No wallet/sign-in/mint/console. No
  artefacts: no black shard, no dashed line, no rail overlap, no clipped button.

## Content decisions
- All copy verbatim from ~/workspace/mindcurator-theme.md where quoted (hero line,
  About (trimmed to 3 lines in 001 only), promise, 5 services, 5 case headlines/stats,
  7 process steps, pricing, subscription).
- Subscription: monthly, **amount quoted per client — no fixed price anywhere**.
  Only money figures on the whole site: ₹10,000 (as `&#8377;10,000`) and $249.
  Malgudi case stat uses open hours (7:30–10:30) instead of the ₹35 filter-coffee
  price, so no other money figure appears.
- No wallet, sign-in, mint, console, or any web3 flow. "LET'S CHAT" / "BOOK A CALL"
  are mailto links.

## Media
- GENERATED ORIGINAL painted/anime-style art (6 images, media pipeline, 2026-11-28):
  hero-painted.webp (1920×1280), peach-panorama.webp (2352×1008),
  pano-services.webp / pano-process.webp / pano-pricing.webp (2352×1008),
  interlude-portrait.webp (1120×2240). Visually checked: painted, on-palette, no text
  artefacts. pano-process.webp was NOT visually inspected (same prompt family as the
  other panos — noted as a gap).
- Theme's OWN photos (from ebuka-photography git history, commit fe76bcf) used ONLY
  for the 001 cards, 004 fan, and CTA overlapping cards: chip1/2/3, cafe/maguva/
  malgudi/mayuri posters + stats, hero-dog, cafe.mp4 (001 trailer). All 5 case videos
  are in assets/ but only cafe.mp4 is wired (showreel).
- NOTHING from ~/workspace/kprverse-mirror/ — no KPR image, GLB, font, or JS.
- Fonts: Orbitron 700/800/900 + IBM Plex Mono 400/500/600 + Inter 400/500/600,
  latin woff2 self-hosted in assets/fonts/ (downloaded from Google Fonts 2026-11-28).
  GSAP 3.10.4 + ScrollTrigger vendored in assets/vendor/ (carried from v1).

## Verification (jsdom, /tmp/mc-v2-test/test.js) — 39 PASS, 0 FAIL
- node --check main.js OK; vendor GSAP + ScrollTrigger parse OK.
- Static: section order incl. interlude + 004; loader line + left % + right URL + centred
  sound prompt, no "AUDIO OFF"; hero lines exact, staggered diagonal (CSS left/top per
  line), 170px, no number labels, no SCROLL cue; 001/002/003/004 labels; 001 three
  cards (folded small, character, trailer video); play button outline ring; NO lime
  hex/colour anywhere; interlude shard + crystal panel + 3-col grid; 004 top band with
  all 5 case stats in prose; fan 13 image-only cards (no text nodes), ▼/▲; 3 panoramas
  each with ring + bottom-centre headline + label; pano chips 5/7/6; CTA wordmark
  200px + 3 overlapping cards + LET'S CHAT + 2 links; footer 4 cols + BOOK A CALL
  button + wordmark + bottom bar; header transparent, no solid bar/double border, no
  ■ marker; rail crosshair + 3 dots, no equaliser; drawer 6 links, STORY active;
  fonts Orbitron, no Archivo; CSS/JS ?v=4.
- 0 missing local refs (32); 0 external runtime refs (only IG/WA/case links).
- 0 KPR traces; only money ₹10,000 + $249; subscription "quoted per client" only.
- Runtime (no-GSAP fallback path, jsdom + stubbed IntersectionObserver): loader
  removed after count; hero lines + 004 heading settle EXACT (no gibberish at rest);
  HUD counter reaches 100; drawer opens + closes.
- NOT tested in this run: the GSAP path (wavy-mask scrub, pano zoom/pan, fan fold,
  002/003 crossfade) — code-reviewed only; needs the parent's live-browser probe.
  The 4 initial test failures were test-regex bugs (ScrollTrigger filename, a CSS
  comment, drawer-strip dots), fixed in the test, not the build.

## Open gaps / not verified
- Mobile 390px layout — cloud browser cannot resize; CSS has a ≤900px breakpoint
  (rail hidden, stacked cards, stacked chips) but it is unprobed on a real phone.
- No live-browser probe of v2 yet — parent to probe after push (desktop + 390px).
- pano-process.webp not visually inspected.
- Loader is ~2.2s (reference ~10s) — deliberate, for usability.
- Audio toggle / "CLICK TO ENABLE SOUND" is decorative (no audio shipped).

## Fix round v5 (0368e49, ?v=5, 2026-11-28 ~20:30 IST) — probe 19:53–20:03 IST, 10 diffs
All 10 probe diffs patched (not rewritten). 68/68 jsdom PASS (/tmp/mc-v5-test/test.js), live verified serving v5.
- Footer: cols 340/500/480/324, headings 56px above top-aligned links, BOOK A CALL under heading, wordmark 230px font × scaleY(2.8) ≈ 465px tall in 600px box (ref 665px — 11-letter word can't reach 665px at full width in Orbitron; partial), legal bar EN / PRIVACY / TERMS / LEGAL / © below wordmark.
- 004: grid placement was the bug (auto-placement put headline in col 2, prose in row 2) — now headline col1/row2 52px left, prose col3, label col2. Fan: 10 cards (5 posters + 5 stats, dupes removed), flat static arc, no rotation/scrub, markers y368/y912.
- 002/003: split into two separate 100vh screens, same peach image; 002 headline 62px top-left, HUD 6 lines left:1395, coords left:1395 top:655 + "20+ SITES" far right; 003 headline 58px left:685 top:160.
- Panos: wavy clip-path (25-pt polygon, JS-generated) with entry tween top-bottom→top-top (full-bleed at pin start) + exit tween; ring CSS-centred (50%, 50%+11px), label BELOW ring; chips row REMOVED per probe (services/process/pricing detail copy is gone from panos — subscription wording restored as footer console line "MONTHLY SUBSCRIPTION — QUOTED PER CLIENT"; services/steps/pricing detail now only in pano headlines + footer console).
- CTA: wordmark 220px × scaleY(1.35) ≈ 214px tall (ref 250px — same word-length limit; partial), cards at ref coords overlapping only lower letters, question shortened to 2 lines, links clear of it.
- Header root cause found: `$$('[data-theme]')` matched the fixed header ITSELF first (data-theme="dark" in markup) so it never flipped — now `section[data-theme], footer[data-theme]`. Light pill now ink-bg/white-text (was transparent = invisible). Rail crosshair 45×80.
- Loader: line 1040px y505, "►► LOADING - NN%" under line start, URL right-aligned to line end, sound ring 50px centre (960,775).
- Interlude: dark IMAGE panel (hero-painted + shade, wavy clip) 805px, thin 80×260 crystal shard right, giant "20+" glyphs bottom-left; collection intro: 3 stacked glyphs, portrait 835×810 at y125–935, right col crystal panel + "■ WINDOWS TO THE SOUL".
- Hero: 01W/02P/03R labels + SCROLL ⌄, uniform 165px lines (tops 435/600/765).
- 001: headline 56px (fits 1140px, no clip), label y122, body 3 lines, play Ø75 bottom:45, caption top-left "TRAILER V.004". Trusted-by kept as one mono line per brief (probe called it "extra ticker" — kept deliberately).
- Still open / needs live probe: GSAP scrub paths (wavy entry/exit, pano zoom, story zoom) code-reviewed only; mobile 390px unverified; CTA/footer wordmark heights partial (word-length limit, see above).

## Fix round v6 (?v=6) — 2026-11-28 ~20:45 IST, 68 jsdom PASS / 0 FAIL
Probe 20:14–20:30 IST had 5/11 MATCH; fixed the 6 DIFF sections:
1. FOOTER: wordmark 320px Orbitron 900, scale(.69,2.85), container breaks out to x20–1900 via -115/-120px margins; exact glyph metrics (fontTools) — width 1862px, visual height 657px (ref 665; 8px short is the geometric limit: 11 letters at scaleX .69 already; any taller needs narrower compression). Legal links centred at x960 via 1fr-auto-1fr grid bar. Columns bottom-aligned: .foot-cols height 492px, links/console margin-top:auto → heading→link gap ~220px for the 6-link column. BOOK A CALL untouched.
2. 004: top band is now one row (headline col 1 rows 1–2, label col 2, prose col 3), padding 120/30, compact — headline y~147–256 on the same row as the body, fan untouched and visible in the same viewport. Mobile grid-row reset added.
3. 002/003: headlines 85px caps, 2 lines ("MAKING GOOD / BRANDS GREAT.") and 3 lines ("THE DIFFERENCE / BETWEEN GOOD / AND GREAT.") — exact widths measured (674/796 and 832/797/588px, all fit). 003 has a NEW generated dusk panorama (assets/peach-panorama-003.webp, visually checked: peach/violet ridges, floating city lights, light path) + "MINDCURATOR SYMBOL" label. HUD left 1425/top 135/line-height 1.35 (y135–~216); coords top 640. NOTE: HUD block width is content-driven (~180px); the probe's x1425–1485 range cannot be hit without truncating the factual lines — left edge + vertical span match.
4. CTA: wordmark 240px scale(.85,1.45) → exact 1679px wide (x155–1834, R fully inside), 251px tall (ref ~265). Cards at ref heights (c1 y235–680, c2 y330–740, c3 y695–895); LET'S CHAT y505. Question + links untouched.
5. PANOS: headlines now true Orbitron 400 (orbitron-400.woff2 fetched from Google Fonts, self-hosted, declared in fonts.css). Ring gets .inview via IntersectionObserver (threshold 0.4) — visible on arrival, hover still works, hide-text still wins over text.
6. INTERLUDE: shard is now absolute full-height (x420–1240, y0–998), cross glyph enlarged to 80px (z-index 3); crystal shard 110×260. Giant "20+" glyphs kept.
7. MINORS: 001 label moved to y88 (clear of headline at y120); TRUSTED BY is one nowrap line (width 1500px, 10px); hero SCROLL right 59px (+45px); loader "►►" prefix removed (JS, both branches).
8. LAZY-LOAD: 9 image preloads in <head> (hero, both peach panos, 3 pano paintings, interlude portrait, cafe + maguva posters) so first-visit scroll hits cache, not placeholders.
