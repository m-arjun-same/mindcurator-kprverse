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
