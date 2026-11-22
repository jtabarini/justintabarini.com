# justintabarini.com

Static bio site, hosted on GitHub Pages.

## Photos
1. Drop originals (any name, any size) into `photos-originals/`. That folder is git-ignored, so full-size originals never get published.
2. Run `python3 scripts/build_photos.py`. It writes web copies to `assets/photos/` with clean lowercase names, resized to 1600px, rotated correctly, and with GPS/location and camera data removed.
3. Edit `assets/photos.js` to choose the headshot, the MMT screenshot, and which gallery photos show (in order, with captions). Photos not listed there never appear.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8003`.
