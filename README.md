# Bridal Fitting Room

A virtual fitting room for wedding dresses. Design a gown, upload a full-length photo, and see the dress placed on your own body.

**[Landing page](https://eldar0904.github.io/bridal-fitting-room/)** · **[Open the live app](https://eldar0904.github.io/bridal-fitting-room/app/)**

![Bridal Atelier: two wedding gowns in a light studio beside the phone version](cover.png)

**Status:** working prototype. The gowns are illustrations, not real shop dresses.

## What it does

- **Guided flow:** Photo → Fit → Style, with a mannequin for trying gowns without a photo.
- **Automatic fitting:** finds the shoulders, hips and feet in the photo, then positions, sizes and tilts the gown. "Fit by tapping" is the manual backup.
- **Gown designer:** 6 silhouettes, 4 necklines, 6 fabric colours, sleeves, veils, train length, lace overlay and gold sash.
- **Saved looks:** kept in the visitor's own browser.
- **Phone version:** screens under 620 px wide open `mobile/` instead: full-screen gowns to swipe through, a mirror with picture options and side-by-side looks. A sample salon booking screen is hidden until there are real salons (`VISIT` in `mobile/index.html`). The current gown, saved looks and language are shared with the computer version.
- **Privacy:** photos are processed in the browser and are never uploaded.

## Run it

The landing page and the app are plain HTML files with no build step. From this folder:

```
python -m http.server 8765
```

Then open http://localhost:8765 for the landing page, or http://localhost:8765/app/ for the app.

An internet connection is needed for the fonts and for body detection, which loads [MediaPipe Pose](https://www.npmjs.com/package/@mediapipe/pose) from jsDelivr the first time a photo is fitted.

Pushing to `main` publishes both through GitHub Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | Landing page. Both pages are in English, Kazakh and Russian: link to a language with `?lang=en`, `?lang=kk` or `?lang=ru` |
| `app/index.html` | The app for computers and tablets: page, styles and code. Sends phones to `mobile/` |
| `mobile/index.html` | The app for phones, with its own gown drawings. Sends wider screens to `app/` |
| `gowns.js` | Gown drawings for the landing page, generated from the app |
| `tools/sync_gowns.py` | Regenerates `gowns.js`. Run it after changing a gown in the app |
| `cover.png` | Cover image, 1600 × 720 |
| `tools/make_cover.py` | Builds `cover.html` from the real landing page and phone version. Serve the project folder, then screenshot the page at 1600 × 720 to update the cover |

## Known limits

- The gown is a flat illustration. It does not drape, follow a pose or go behind the arms, and it does not predict size or fit.
- The phone layout has been checked in a phone-sized browser window, not on a physical phone.

## Next steps

- Choose the audience: brides, or bridal shops showing their own dresses.
- Named ready-made gowns with a booking button, a before/after slider, and side-by-side saved looks.
- Explore AI try-on with real dress photos.
