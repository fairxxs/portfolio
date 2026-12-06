# Gaukhar Asyrzhanova: Video Editor & Creative

Portfolio site. Plain HTML + CSS + JS with no build step, served by GitHub Pages.
Visual direction: dark romantic glam × Y2K luxury (velvet, lace, chrome, rhinestones).

```
index.html              page structure (hero, work, why me, contact, player)
assets/css/style.css    the whole visual system
assets/js/projects.js   ← ALL PROJECT DATA (titles, texts, moments, covers)
assets/js/i18n.js       Russian text for the page
assets/js/main.js       rendering, video player, language switch
media/video/            videos (H.264 MP4, each under 100 MB)
media/posters/          poster frames shown in the player
media/covers/           frames chosen for the project covers
media/stills/           frames used in the hero and on covers
```

## Add a project

1. Put the MP4 (H.264, under 100 MB) in `media/video/` and a sharp frame in `media/posters/`.
   Bigger films: upload to YouTube and use `youtube: "VIDEO_ID"` instead of `src`.
2. Copy an entry in `assets/js/projects.js` and fill it in. `layout` decides where it
   appears (`feature`, `film` or `reel`); `cover` decides the cover style
   (`magazine`, `doc`, `film` or `reel`).
3. `moments` are real timestamps in seconds. Clicking one opens the player at that second.
4. Add the Russian text in the project's `ru` block.

## English / Russian

The site opens in Russian for ru/kk/be/uk browsers, otherwise in English. The EN/RU switch
remembers the choice. Direct links: `?lang=en`, `?lang=ru`.

## After editing CSS/JS

Bump `?v=10` on the asset links in `index.html` so visitors don't get a cached copy.
