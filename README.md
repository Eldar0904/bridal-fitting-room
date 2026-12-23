# Bridal Fitting Room

A fitting room for wedding dresses you find online. Add a screenshot from a shop or Instagram, and the app cuts the dress out and fits it to your photo.

**[Landing page](https://eldar0904.github.io/bridal-fitting-room/)** · **[Open the live app](https://eldar0904.github.io/bridal-fitting-room/app/)**

![Bridal Atelier: two wedding gowns in a light studio beside the phone version](cover.png)

**Status:** working prototype. The two example dresses in the app are drawings.

## What it does

- **Add a dress:** from a screenshot or saved picture. The dress is cut out automatically, and a brush cleans up the edges.
- **Try it on:** on a mannequin, or on a full-length photo. The app finds the body and sizes the dress, with sliders for size, width and length.
- **Remember where it came from:** shop name, price and link are kept with each dress.
- **Compare:** two dresses side by side.
- **Privacy:** pictures are processed in the browser and are never uploaded. Dresses are saved in that browser only.

## Run it

The landing page and the app are plain HTML files with no build step. From this folder:

```
python -m http.server 8765
```

Then open http://localhost:8765 for the landing page, or http://localhost:8765/app/ for the app.

An internet connection is needed for the fonts. The first cut-out loads about 37 MB of [MediaPipe](https://ai.google.dev/edge/mediapipe) files from `app/lib/`.

Pushing to `main` publishes both through GitHub Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | Landing page. Both pages are in English, Kazakh and Russian: link to a language with `?lang=en`, `?lang=kk` or `?lang=ru` |
| `app/index.html` | The app: page, styles and code. On wider screens it is shown in a phone-sized frame |
| `app/lib/` | MediaPipe library and models, Apache License 2.0 |
| `mobile/index.html` | Sends old links to `app/` |
| `gowns.js` | Gown drawings for the landing page |
| `cover.png` | Cover image, 1600 × 720 |
| `tools/make_cover.py` | Builds `cover.html` from the real landing page and app. Serve the project folder, then screenshot the page at 1600 × 720 to update the cover |

## Known limits

- The dress is laid flat over the photo. It does not drape or follow a pose, and it does not predict size or fit. The person's own clothes can show around it.
- Hands or a bouquet in front of the dress are painted over and can leave traces.
- Dresses are added as pictures. A shop link is saved for reference but not opened.
- The layout has been checked in a phone-sized browser window, not on a physical phone.
