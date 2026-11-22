// Which photos appear on the page, and what they say.
//
// 1. Drop originals (any name, any size) into photos-originals/  (never published)
// 2. Run:  python3 scripts/build_photos.py
//    -> web-ready copies land in assets/photos/ with clean names, resized,
//       with GPS/location and camera data removed.
// 3. Edit the lists below. Order here = order on the page. Any number of
//    gallery photos works; the grid wraps on its own.
//
// "file" is the name in assets/photos/. "caption" is optional ("" hides it).

window.SITE_PHOTOS = {
  headshot: { file: "headshot.jpg", alt: "Justin smiling in front of a waterfall" },

  mmt: { file: "geolift-tool.png", alt: "The MMT Tool showing a finished go-dark test readout" },

  // Shown in the "Off the clock" section.
  gallery: [
    { file: "macchu-pichu.jpg", caption: "", alt: "Justin and a friend at Machu Picchu" },
    { file: "concert.jpg", caption: "", alt: "A concert stage lit up in blue" },
    { file: "world-cup.jpg", caption: "", alt: "Justin and a friend in England shirts at a World Cup match" },
    { file: "travel-photo.jpg", caption: "", alt: "A wooden ladder trail above a lake and green hills" },
  ],

  // Built and ready, but NOT shown. Move a line up into `gallery` to use it.
  // { file: "tuscany.jpg", caption: "", alt: "Justin with a drink at Borgo San Vincenzo in Italy" },
  // { file: "restaurant.jpg", caption: "", alt: "Justin smiling at a restaurant booth with a drink" },
  // { file: "backup-dinner-dessert.jpg", caption: "", alt: "Justin about to eat a crème brûlée" },
  // { file: "backup-travel.jpg", caption: "", alt: "Justin taking a selfie next to blue hydrangeas" },
};
