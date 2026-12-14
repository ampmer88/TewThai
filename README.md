# TewThai

Thai speaking course for tourists & expats. Sister app of [TewEng](https://github.com/ampmer88/teweng).

## Status

v1 scaffold: a static, vanilla-JS, data-driven lesson player, seeded with the two lessons validated as a mock-up (Lesson 0: sounds & romanization, Lesson 8: ordering at a food stall). No build step, no framework.

## Structure

- `index.html` — page shell (header, step nav, lesson card, bottom nav)
- `css/style.css` — all styling
- `js/app.js` — the lesson engine: state, rendering, event handling, TTS/dictation hookup
- `js/lessons/lesson-N.js` — one file per lesson's content and step views, registered on `window.TEWTHAI_LESSONS[N]`

### Adding a new lesson

1. Copy `js/lessons/lesson-8.js` as a starting point.
2. Fill in content arrays (phrases, dialogue, etc.) and the `makeViews(App)` step functions — `App` exposes `T` (bilingual text), `P`/`PR` (politeness particle), `fill`/`fillr`, `tag`, `pb` (play button), `w` (tappable word chip), `S` (shared state), `$` (dom lookup).
3. Register it: `window.TEWTHAI_LESSONS[N] = {t, s, steps, makeViews, ...anyDataTheEngineNeedsByDataset}`.
4. Add a `<script src="js/lessons/lesson-N.js"></script>` before `js/app.js` in `index.html`.

Romanization uses the standard Paiboon system (k/t/p = aspirated, g/dt/bp = unaspirated; special vowel letters ɛ ɔ ə ʉ).

## Running locally

Any static file server works, e.g.:

```sh
npx serve .
```

## Deploying

`Dockerfile` + `Caddyfile` serve the static files behind Caddy (same pattern as TewEng), for platforms like Railway.
