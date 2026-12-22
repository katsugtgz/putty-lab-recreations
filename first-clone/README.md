# First recreation

Interactive static HTML/CSS/JS study of [Google Labs Play with Putty](https://labs.google/playwithputty). It has no collaboration backend; the collaborator cursors and demo panels are local interactions.

## Run

From this folder:

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/. Move the pointer across the headline, wait for collaborator cursor trails, hover the CTA, scroll, then hover or focus the demo panels.

The page follows `prefers-reduced-motion`: pointer trails and decorative text motion are disabled when reduction is requested. To inspect full motion, emulate `prefers-reduced-motion: no-preference` in browser DevTools or turn off the OS reduced-motion preference.

## Compare

`DESIGN.md` contains measured source geometry and implementation notes. Raw source captures and generated Replica reports are not bundled.

## Rights

Unofficial educational recreation. Google's branding, page copy, hosted fonts, waitlist and video remain their owners' materials. Reuse only with appropriate rights. Original implementation is covered by the repository's CC0 1.0 dedication; third-party materials are not.
