// Fills the photo slots from window.SITE_PHOTOS (assets/photos.js).
(function () {
  "use strict";
  var cfg = window.SITE_PHOTOS || {};
  var BASE = "assets/photos/";

  function fill(fig, photo, lazy) {
    fig.setAttribute("data-label", photo && photo.file ? photo.file : "photo");
    if (!photo || !photo.file) {
      fig.classList.add("photo--empty");
      return;
    }
    var img = document.createElement("img");
    img.src = BASE + photo.file;
    img.alt = photo.alt || "";
    if (lazy) img.loading = "lazy";
    img.onerror = function () {
      fig.classList.add("photo--empty");
      img.remove();
    };
    fig.appendChild(img);
    if (photo.caption) {
      var cap = document.createElement("figcaption");
      cap.textContent = photo.caption;
      fig.appendChild(cap);
    }
  }

  document.querySelectorAll("[data-slot]").forEach(function (fig) {
    fill(fig, cfg[fig.getAttribute("data-slot")], false);
  });

  var gallery = document.getElementById("gallery");
  var items = cfg.gallery || [];
  if (gallery) {
    if (!items.length) {
      var section = gallery.closest("section");
      if (section) section.hidden = true;
    }
    items.forEach(function (photo) {
      var fig = document.createElement("figure");
      fig.className = "photo";
      fill(fig, photo, true);
      gallery.appendChild(fig);
    });
  }
})();
