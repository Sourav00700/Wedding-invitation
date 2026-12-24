# Wedding invitation website 

A mobile-first interactive invitation: opening wine-velvet book, first page, pull-to-reveal "Save the Date"
live countdown, swipeable function cards and photos, reception card, map, closing page. Plain HTML, CSS and
JavaScript. There is nothing to install or build.

## 1. Change your details
Open **config.js** and edit names, parents, dates, venue, functions, photos. Save.

## 2. Change the photos
* Put your photos in `assets/photos/`. Easiest way: `python tools/prepare_photos.py a.jpg b.jpg c.jpg`
  (resizes them and makes the blurred first-page picture `hero.jpg`), then list `assets/photos/photo1.jpg` ... in `config.js`.
* The five illustrated cards are in `assets/scenes/` (same file names, replace if you like).
* Music: replace `assets/music.mp3` (keep it under about 3 MB so it loads fast on mobile data).

## 3. Put it online
1. Push this folder to GitHub (the files must be at the top level of the repository, next to `index.html`).
2. On vercel.com choose **Add New > Project**, pick the repository, leave every setting as it is
   (Framework: Other, no build command, no output directory) and press **Deploy**.
3. Every later push to GitHub updates the site automatically.

## 4. WhatsApp link preview
In `index.html`, change `og:image` to the full address of your picture, for example
`https://your-site.vercel.app/assets/og.jpg`, and edit the title and description. Replace `assets/og.jpg`
(1200 x 630) with your own picture.

## Notes
* Music starts when the guest taps the box (phones do not allow sound before a tap). The small round button
  at the bottom right pauses it. It uses an MP3 file, which works on iPhone and Android.
* To test on your computer, open a terminal in this folder and run `python3 -m http.server 8000`,
  then open http://localhost:8000 (opening index.html by double-click also works).
