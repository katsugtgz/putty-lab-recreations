# Play with Putty · Clone Studies

Two independent, interactive recreations of [Google Labs' Play with Putty](https://labs.google/playwithputty). Frontend studies of its typography, movement and interaction. Neither is affiliated with Google.

![DeepSeek recreation: cursor-follow trails over the Play with Putty hero](showcase.gif)

## Projects

| Project | Preview | Notes |
| --- | --- | --- |
| [First recreation](first-clone/) | Open from the landing page | Measured design notes and behavior check. |
| [Independent recreation](deepseek-clone/) | Open from the landing page | Independent build, Replica results and behavior checks. |

Both pages use HTML/CSS/JS rather than screenshot backgrounds. Pointer movement drives three delayed collaborator cursors and reactive headline glyphs. Feature demos, hover states, scroll behavior and reduced-motion handling are included.

## Run locally

Install Node.js 20+ and Python 3. Then from the repository root:

```sh
npm install
python -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173/ for the project landing page, then open either clone link. Run `npm run check:first` and `npm run check:independent` from the repository root; both check their matching clone route.

## GitHub Pages

The site is served from the repository root on `main`: [open the Pages site](https://katsugtgz.github.io/putty-lab-recreations/). The landing page links to both clones. Visitors who request reduced motion see a still poster in place of the showcase GIF.

## Fidelity

The first recreation's final Replica load comparison scored **99.75/100** and CTA hover scored **99.87/100**. The independent recreation scored **99.7/100** for load and **99.2/100** for CTA hover. Scores apply only to captured hero states, viewports and actions, not the full page or universal pixel parity. See each project's `DESIGN.md` for methods and known differences. Source captures and generated Replica reports are not bundled.

## Rights

Play with Putty names, Google Labs branding, fonts, copy, waitlist links, embedded video and associated assets belong to their respective owners. This repository is an unofficial educational recreation; it does not grant rights to reuse those materials. The showcase GIF uses evenly sampled 12 fps frames rendered from the independent local recreation, not a recording of Google's page. Replace third-party assets and copy with material you have rights to use before adapting or publishing a derivative.

The two local implementations are dedicated to the public domain under [CC0 1.0](LICENSE). This dedication covers only original code and documentation in this repository, not third-party marks, assets, fonts, video, copy or services linked above.
