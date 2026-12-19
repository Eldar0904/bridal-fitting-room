# Bridal Fitting Room

A virtual fitting room for wedding dresses. Design a gown, upload a full-length photo, and see the dress placed on your own body.

**[Open the live app](https://eldar0904.github.io/bridal-fitting-room/)**

![Three gowns in arched gold mirrors](cover.png)

**Status:** working prototype. The gowns are illustrations, not real shop dresses.

## What it does

- **Guided flow:** Photo → Fit → Style, with a mannequin for trying gowns without a photo.
- **Automatic fitting:** finds the shoulders, hips and feet in the photo, then positions, sizes and tilts the gown. "Fit by tapping" is the manual backup.
- **Gown designer:** 6 silhouettes, 4 necklines, 6 fabric colours, sleeves, veils, train length, lace overlay and gold sash.
- **Saved looks:** kept in the visitor's own browser.
- **Phone layout:** the mirror stays in view, with options in a tabbed bottom panel.
- **Privacy:** photos are processed in the browser and are never uploaded.

## Run it

The whole app is one file, `index.html`, with no build step. From this folder:

```
python -m http.server 8765
```

Then open http://localhost:8765.

An internet connection is needed for the fonts and for body detection, which loads [MediaPipe Pose](https://www.npmjs.com/package/@mediapipe/pose) from jsDelivr the first time a photo is fitted.

Pushing to `main` publishes the app through GitHub Pages.

## Files

| File | Purpose |
|---|---|
| `index.html` | The app: page, styles and code |
| `cover.png` | Cover image, 1600 × 720 |
| `tools/make_cover.py` | Builds `cover.html` from the app's own gown drawings. Run it from the project folder, then screenshot the page at 1600 × 720 to update the cover |

## Known limits

- The gown is a flat illustration. It does not drape, follow a pose or go behind the arms, and it does not predict size or fit.
- The phone layout has been checked in a phone-sized browser window, not on a physical phone.

## Next steps

- Choose the audience: brides, or bridal shops showing their own dresses.
- Named ready-made gowns with a booking button, a before/after slider, and side-by-side saved looks.
- Explore AI try-on with real dress photos.
