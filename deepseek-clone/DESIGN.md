# Play with Putty — independent clone design

## Scope (written before build)

- **Target:** https://labs.google/playwithputty, scoped by `main section:first-of-type` for Replica load and CTA-hover baselines; wider sections (about, features, footer) checked by paired Playwright replay.
- **Destination:** `C:/Users/asd/Documents/playputty-clone-deepseek`, static HTML/CSS/JS (`index.html`, `styles.css`, `app.js`), no framework.
- **Level:** `exact` — layout ≥ 98, style ≥ 98, pixels ≥ 97, motion ≥ 95.
- **States:** `load` at 1440×900 and 390×844; `hover:a.try-it-now-btn` at 1440×900; paired pointer path, scroll offsets (0–2500px), and demo/CTA/highlight hovers via Playwright replay. Motion 1500ms at 12fps, settle 2500ms, light scheme, DPR 1, cookie region hidden with `[role="region"]`.
- **Rights:** Google Labs/Play with Putty branding, Google Sans/Google Sans Flex, Instrument Serif, copy, waitlist form, YouTube video `QEJhjQSdG-M`, and Google Labs lockup belong to their owners. The local study links/loads those reference assets only as a private study; publication requires licensed replacements. No reference screenshot is used as page artwork. The scroll cue is a real button with an SVG arrow for keyboard access (reference has a decorative SVG only).

## Evidence (fresh capture, 2026-12-22)

- Replica load: exact PASS, score 99.7 (layout 99.3, style 100, pixels 99.7, motion 100).
- Replica CTA hover: exact PASS, score 99.2 (layout 99.5, style 100, pixels 100, motion 97.3).
- Paired replay used 14 pointer samples, 8 scroll offsets, and 5 hover targets. Generated replay frames and source captures are not included in this public repository.

## Measured tokens (from fresh blueprints)

| Token | Value |
|---|---|
| Paper / ink | `#faf9f7` / `#1f1f1f` |
| Accent green / highlight bg / highlight text | `#4ade80` / `#dbfce7` / `#008a3e` |
| Stage colors | collaboration `#fafafa`, element `#f472b6`, history `#f87171`, about `#ececec`, story `#a695f4`, features `#1f1f1f` |
| Collaborator tags | `#4ade80`, `#f472b6`, `#facc15` |
| Fonts | Google Sans (400/500/700), Google Sans Flex (700), Instrument Serif italic (expressive hover) |
| Type scale (desktop) | display 180/153, subtitle 24/33, CTA 18/28, tag 12/18; mobile display 59.3/50.4, subtitle 20/27.5 |
| Display tracking | -9px (-0.05em); second line per-glyph tracking -3.6, -1.8, +7.2, +1.8px |
| Radii | pill `3.35544e+07px`; highlight 8px |
| Dots | `radial-gradient(#000000 1.5px, transparent 1.5px)` at 64px pitch, opacity 0.14 |
| CTA | 213×68 desktop, padding 20/40, radius pill; 390px: padding 16/40 |
| Shadows | tags `0 1px 3px #0000001a, 0 1px 2px -1px #0000001a` |

## Measured layout

- Root hero at 1440×900: 1440×979. Dot grid inset 0. Cursor SVGs 38×38; labels at offset 24px, y -4px.
- Headline box `[256,176 928×306]`; subtitle `[439,530 563×37]`; CTA `[613,591 213×68]`; decorative chevron `[704,683 32×32]`.
- Mobile headline 59.3px, CTA padding 16/40, collaborator cursors and down cue hidden by reference (cue kept in clone for accessibility).
- Full-page bands: fixed masthead; hero; 16:9 video in grey band; lavender about story; dark features section with three equal square demo stages; light footer.
- Features heading 72/72 weight 600, -0.05em; demo stages radius 40px; captions below stages.

## Interactive states

- **Pointer trails:** three collaborators (`Szymon`, `Riley`, `Amit`) chase the cursor with per-frame attraction `3e-4 + i*1e-4`, velocity damping 0.97, sinusoidal target offsets, and boundary bounce `-0.4`. Agent No. 1 lags most; all three stay active after pointer stops. Reduced motion hides them.
- **Glyphs:** proximity to pointer and collaborators nudges each glyph paint; hover lifts 26px, scales 1.25, rotates ±12deg, changes color, P/T get dashed outline, and every fourth glyph switches to Instrument Serif italic. Entry animation 800ms `cubic-bezier(0.19,1,0.22,1)`, fill backwards.
- **Subtitle:** highlight hover drops the green box and waves letters in green/blue/pink/yellow. `collaborative` is split into character spans.
- **CTA:** hover/focus expands blob by 10px on all sides with 700ms `cubic-bezier(0.23,1,0.32,1)`; reference randomizes the palette color, clone fixes yellow for deterministic measurement.
- **Scroll:** hero stage scales to ~0.6 and fades as the video covers it; masthead flips dark over features; scroll cue scrolls to the about section. Reveal transitions on story/features.
- **Demos:** realtime chat bubbles drift and reposition on hover/focus; element selection moves and recolors pink; version history advances on timed interval, hover and keyboard focus. All three demos are `tabindex="0"` with focus-visible rings.
- **Video:** 16:9 YouTube privacy-enhanced iframe, lazy, not autoplaying. Third-party playback is outside capture parity.

## Implementation guidance (not recovered CSS)

- Use CSS container query units on demos so all three mocks scale together.
- Keep document order; use `aria-hidden="true"` on cursor and decorative layers.
- Under `prefers-reduced-motion: reduce`, disable trails, glyph/subtitle/CTA animation, brand blob motion, reveal/scroll scaling, and all demo drift; keep content, hover/focus states and controls working.
- Fonts are loaded from Google Fonts (Google Sans, Instrument Serif) with system fallbacks. Await `document.fonts.ready` in checks.

## Known differences / limits

- Scroll cue is a `<button>` (reference decorative SVG only) — intentional keyboard accessibility, reported as one extra control.
- Reference CTA hover picks a random color per interaction; clone uses fixed `#facc15`. Fresh reference capture settled yellow but its transition log saw red, leaving a small motion-axis residual.
- Collaborator trajectories depend on random phase/frame cadence; paired replay cursor positions converge but do not match exactly (mean max-cursor delta 233.8px, worst 441.1px over 14 moving samples; later frames converge to 1.4–88px).
- Mobile subtitle glyph rasterization differs by ~0.03–0.05% of pixels.
- YouTube embed appearance/playback can vary by network/player state; not captured as a stable frame.
- Replica pass is scoped to the captured selector, viewports and actions, not universal 1:1 parity.
