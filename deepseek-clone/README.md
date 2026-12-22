# Independent recreation

A separate static HTML/CSS/JS recreation of [Google Labs Play with Putty](https://labs.google/playwithputty), produced independently from the first build. There is no collaboration backend; collaborators and demos are simulated in the browser.

## Run

From this folder:

```sh
python -m http.server 4174 --bind 127.0.0.1
```

Open http://127.0.0.1:4174/. Move the pointer over the hero headline to see delayed collaborator cursors, hover the CTA, scroll to the feature demos, and focus them by keyboard. Desktop with `prefers-reduced-motion: no-preference` shows full trails. Reduced-motion mode intentionally hides decorative movement.

## Check

```sh
node check.mjs
```

Requires the project-local Replica/Playwright tool checkout at `.tools/replica-main/`, not included in this repository. `DESIGN.md` records measured states, scores, evidence and known differences. Recreate fresh Replica captures before changing the code; local source captures and generated reports were not bundled.

## Rights

Unofficial educational recreation. Google branding, copy, fonts, waitlist and video belong to their owners. This repository does not grant reuse rights for third-party materials. Original implementation is covered by the root CC0 1.0 dedication; third-party materials are excluded.
