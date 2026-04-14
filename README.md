# FCML — INFO 521 Study Shell

## Structure
```
fcml_site/
├── index.html           ← root redirect only (see note below)
├── splash.html          ← entry point
├── main.html            ← app shell
├── css/
│   ├── splash.css       ← splash layout + arc button
│   └── main.css         ← main shell styles
├── js/
│   ├── glitch.js        ← HELIX_GLITCH module (RGB + laser effects)
│   ├── splash.js        ← arc logic + navigation
│   └── main.js          ← chapter nav shell
├── assets/
│   └── fcml_hero.png    ← loss-surface hero image
├── tools/
│   └── helix_glitch.html
└── content/             ← iframe sub-pages (ch1/, ch2/, ...)
```

### Note on index.html
`index.html` is a convenience shim — it contains only a meta-refresh redirect to
`splash.html`. It is not referenced by any other file in the project. Its sole
purpose is to handle root URL access:

- **Locally** (`python -m http.server`) — `localhost:8000/` hits `index.html` and
  immediately bounces to `splash.html`
- **GitHub Pages** — `username.github.io/repo/` does the same

If you always navigate directly to `splash.html`, `index.html` is never touched.
It can be removed without breaking anything.

## Run locally
```bash
cd fcml_site
python -m http.server 8000
# → http://localhost:8000/splash.html
```

## How glitch.js is wired
`glitch.js` exposes `window.HELIX_GLITCH`.  
`splash.js` calls:
- `HELIX_GLITCH.init('glitch-canvas')` — loads fcml_hero.png, starts auto-glitch
- `HELIX_GLITCH.setAuto(false)` — stops idle animation on click
- `HELIX_GLITCH.triggerOnce(cb)` — quick one-shot jitter for the nav transition

To swap the image: replace `assets/fcml_hero.png`.  
To change the effect style: edit `DEFAULTS` in `js/glitch.js` (intensity, channel, rollSpeed, etc.)

## Wiring content pages
In `js/main.js`, add to the `pages` object:
```js
pages[2]['notes']['2.1 Design Matrix'] = 'content/ch2/notes_2_1.html';
```
