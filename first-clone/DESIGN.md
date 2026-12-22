---
name: Google Experimental — Play with Putty
colors:
  page: "#FAF9F7"
  ink: "#1F1F1F"
  project-story: "#A695F4"
  collaboration-stage: "#FAFAFA"
  element-stage: "#F472B6"
  history-stage: "#F87171"
  white: "#FFFFFF"
typography:
  display:
    fontFamily: "Google Sans Flex, Google Sans, system-ui, sans-serif"
    fontSize: "min(180px, calc((100vw - 64px) / 5.5))"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "-0.05em"
  heading:
    fontFamily: "Google Sans, Product Sans, system-ui, sans-serif"
    fontSize: "clamp(2rem, 5vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.05em"
  body:
    fontFamily: "Google Sans, Product Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  expressive-hover:
    fontFamily: "Instrument Serif, serif"
    fontStyle: italic
  body-large:
    fontFamily: "Google Sans, Product Sans, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 2vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: "Google Sans, Product Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
rounded:
  button: 999px
  card: 40px
  inner-ui: 16px
spacing:
  nav-height: "88px"
  page-gutter: "clamp(1rem, 3vw, 2rem)"
  section-space: "clamp(5rem, 12vw, 11rem)"
---

# Google Experimental — Play with Putty

## Scope and evidence

- **Primary source:** https://labs.google/playwithputty
- **Reference set:** Google Labs pages supplied by the user (Pillowfort, Stitch Loop, Tabletop, Playground, Edge apps, AI Edge Gallery, Play with Putty, Dreambeans, Science, Pomelli, Project Genie, Learn Your Way, Disco, Vantage, Eloquent).
- **Reference measurements:** Chrome desktop 1440×900 CSS px, DPR 1. At runtime page content width was 1425px due to a 15px scrollbar; full-page height 3459px.
- **Interaction observation:** pointer moved across hero, time-sampled over 8 frames; scroll states sampled top through footer; video hover; each of three feature demonstrations hovered. Raw reference captures are not included in this public repository.
- **Classification:** boxes, font families, font sizes/weights/line-height, tracking, and background colors below are measured. The touch/cursor spring and about-region movement descriptions are observed. Responsive token values and mobile transformations are implementation guidance, not recovered original CSS declarations.
- **Scope:** preserve the Play with Putty product identity and page, while borrowing the broader shared language of the supplied Google Labs experiments: direct product-first copy, an oversized signature focal point, soft neutrals, confident color blocks, constrained navigation, and hands-on demos. Do not force one page's colors or interaction pattern onto other experiments.

## Patterns for your own site

- **Lead with the product, not the platform.** [Pillowfort](https://labs.google.com/pillowfort/), [Playground](https://labs.google/playground), and [Dreambeans](https://labs.google/dreambeans) pair a brief premise with a concrete action: create, play, or download. Pick one verb, then let a demo explain the rest.
- **Show the output in the hero.** [Tabletop](https://tabletop.google/), [Disco](https://labs.google/disco), and [Project Genie](https://labs.google/fx/projectgenie/) frame an experience rather than listing feature claims. Use a working sample, a short loop, or an interactive illustration. Putty's collaborator cursors are its example of this pattern, not a shared component.
- **Separate explanation from demonstration.** [Pomelli](https://labs.google.com/pomelli/about/) uses a short outcome statement. [Gemini for Science](https://labs.google/science/) organizes different experiments by research task. [AI Edge apps](https://developers.google.com/edge/apps) and [AI Edge Gallery](https://github.com/google-ai-edge/gallery) are catalogs, not landing-page geometry references. Use their organization if you have multiple demos; don't import their docs navigation.
- **Coverage limits:** Stitch Loop returned no usable text in the fetched result, Learn Your Way returned a construction notice, and Vantage required login. None of those three informed the measured tokens.

## Visual direction

Experimental, welcoming, physical. Keep typography and layout quiet enough for the hero and the three little collaborators to own attention. Use color as a material surface, not a generic gradient decoration. Make the hero feel like a shared whiteboard: three named colored pointers visibly move toward the real cursor with their own trailing positions; gentle letter nudges respond to proximity. Keep content in full-width horizontal bands. The black features section must feel like an interactive demo gallery, not a SaaS card grid.

## Observed page structure

1. A fixed 88px desktop masthead, product wordmark and experiment badge left, Google Labs mark centered, waitlist link right.
2. Cream hero band: two-line uppercase `PLAY WITH / PUTTY`, at 180px display size, 153px line height, -9px letter spacing; a small centered sentence with a green-highlighted phrase; rounded waitlist action; a quiet down chevron. Three labeled participant pointers overlap and orbit the title under mouse movement.
3. About band: large embedded 16:9 video followed by a lavender narrative block. Heading measured at 65px/97.5px, weight 700, -1.625px tracking. Two centered paragraphs.
4. Charcoal features band: centered `Core Features`, 72px/72px weight 600, -3.6px tracking. Three horizontally aligned demo areas: realtime collaborator chat, direct-to-element selection, shared version ledger. Their illustrations are flat, oversized UI artifacts on warm-white, saturated-pink, and coral surfaces. Captions sit immediately beneath each demo.
5. Light footer: wordmark and experiment marker left, Privacy and Terms right.

## Interactive states

- **Pointer:** the three cursors (Szymon, Riley, Amit) continue moving after the pointer stops. The public client script confirms per-frame attraction coefficients 0.0003/0.0004/0.0005, velocity damping 0.97, sinusoidal targets, and boundary bounce factor -0.4. The recreation implements these observed rules; real-time trajectories still depend on frame cadence and animation phase.
- **Typography:** cursor proximity and viewport pointer position drift individual glyphs. Hover raises the glyph 26px, scales to 1.25 and rotates ±12 degrees; selected glyphs switch to italic Instrument Serif. P and T show dashed outlines. Hovering "collaborative" removes the highlight and waves its colored letters.
- **Scroll:** the masthead remains pinned. The hero scales from 100% to roughly 60% before the video covers it. The chevron scrolls to the video at page y=900 on desktop. Lavender copy and the dark feature gallery follow.
- **Feature demos:** timed frames show moving collaborator notes, changing selection outlines, and a stepping version-history row. Hover samples include these changes but do not isolate every trigger from the demos' timed cycles. The recreation keeps these behaviors distinct and adds keyboard focus states.
- **Waitlist:** action is a link to the original Google waitlist form. For a faithful local clone, link to the same destination rather than create a fake local signup.
- **Video:** reference embeds YouTube video `QEJhjQSdG-M`; stream playback is external and Replica cannot fetch stable frames. Retain the player/thumbnail appearance, annotate the third-party region as a placeholder if necessary, or use an authorized recording.

## Layout and spacing

Use full-bleed color bands. Center the hero title and actions. At desktop, keep the masthead product and CTA aligned to page gutters, Google Labs identity centered independently. Give the title a max-width close to five and a half glyphs per line at the measured font; two deliberate lines. About paragraphs use a restrained reading width. Feature demos use three equal columns with 48px column gaps and square outer stages; the inner mock interfaces can be portrait. Captions sit below the stages. On narrow screens, stack the feature demonstrations in source order, scale title with `clamp()`, keep headings readable, and maintain comfortable outer gutters. Use intrinsic sizing and `aspect-ratio: 16/9` for video.

## Components

### Masthead

Fixed, high z-index, 88px desktop height; soft frosted neutral surface. Product icon is a rounded blob that changes color, wordmark bold, experiment marker a small filled pill. Google Labs lockup centered. A right-aligned text link is the only primary nav action. Do not add nav items.

### Hero

Large display title; tight negative tracking; centered line breaks. Description small relative to title. One pill CTA with clear text; green emphasis only on the word "collaborative". Cursor labels use distinct soft hues and small dark text; pointer glyphs black. Hero canvas should track viewport pointer coordinates and animate cursor markers independently.

### About

Near-white band with one wide 16:9 video. Lavender band, centered dark text, two separate paragraph blocks. Keep the direct copy and spacing; no borders or decorative cards.

### Feature gallery

Near-black background. Three independently illustrated interactions; wide desktop row, narrow-device stack. Warm-white collaboration mock, saturated pink element-selection mock, coral history mock. Card surfaces have large rounded corners; no floating generic cards. Hover animates the illustration's own state, not the whole card.

### Footer

Neutral light band. Product wordmark + experiment badge; legal links at opposite edge. Minimal visual weight.

## Interaction implementation

- Use `pointermove` on the hero surface; transform client coordinates into hero-local coordinates.
- Track 3 cursor targets, each with a different spring/trailing response; apply transforms through `requestAnimationFrame` or native CSS transitions. Avoid React render per pointer event.
- Set `aria-hidden="true"` on decorative cursor layers. Provide a reduced-motion path that removes trails and title nudges.
- Feature states must also be reachable by keyboard focus. Use a real button or focusable demo wrapper with `:hover` and `:focus-visible` states.
- Preserve all content in document order. Do not reposition focusable items visually out of order.
- Do not autoplay the embedded video. Keep its 16:9 footprint reserved to avoid layout shift.

## Assets and rights

Reference uses Google Labs/Play with Putty wordmarks, Google Sans families, custom cursor icons/animations, a YouTube embed, and purpose-built mock UI. This local study reuses the official Google Labs lockup URL, Google-hosted font, original text, external video and waitlist links. UI and animation are implemented locally; no page screenshot is used as artwork. The provided reference screenshot is evidence only, not a page asset. Use the official Google assets/font only when licensed/available to the user's project. Otherwise use system sans and recreated text shapes; record the differences. Never substitute the screenshot itself for a built UI.

## Fidelity facts and limits

- Main measured CSS viewport 1440×900; source layout width 1425px because of scrollbar. Hero title box `[249,176,928,306]`; title `Google Sans Flex, Google Sans, system-ui, sans-serif`, 180px, weight 700, line 153px, tracking -9px.
- Hero action box `[606,591,213,68]`, text 18px, weight 500. About video box `[178,1004,1069,601]` (16:9). About title box `[377,1805,672,98]`, 65px, weight 700, line 97.5px, tracking -1.625px. Features band starts at page y=2337px; heading box `[66,2497,1293,68]`, 72px, weight 600, line 72px, tracking -3.6px.
- Selected paired pointer, scroll, and hover replays are linked from the root README. Raw screenshots and measurement dumps are excluded from this repository.
- The supplied experiment set spans unrelated purposes, so there is no single exact shared palette or component recipe. Apply shared principles selectively; page-specific geometry and animation come from Play with Putty alone.
- Mobile measurements were collected at 390×844. Re-run Replica at that exact viewport to determine fidelity; do not infer pixel parity from desktop.
- Source-controlled content may change. Clone fidelity is measured to the captured state and the named viewports, not claimed as universal 1:1 parity.
