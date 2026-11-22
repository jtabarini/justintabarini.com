"""Make web-ready copies of the photos in photos-originals/.

    python3 scripts/build_photos.py

For every image in photos-originals/ (any name; .jpg .jpeg .JPG .png .heic .webp):
  * rotates it the way the phone meant it (EXIF orientation),
  * shrinks it so the long edge is at most 1600px,
  * drops ALL metadata, including GPS location, camera and date,
  * writes assets/photos/<clean-name>.jpg (screenshots stay .png).

Clean names are lowercase with dashes: "macchu_pichu.JPG" -> "macchu-pichu.jpg".
photos-originals/ is git-ignored, so the full-size originals never get published.
Only the files you list in assets/photos.js appear on the page.
Safe to re-run; it rebuilds everything.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "photos-originals"
OUT = ROOT / "assets" / "photos"
LONG_EDGE = 1600
EXTS = {".jpg", ".jpeg", ".png", ".heic", ".heif", ".webp"}


def clean_name(path: Path, keep_png: bool) -> str:
    stem = re.sub(r"[^a-z0-9]+", "-", path.stem.lower()).strip("-")
    return f"{stem}.{'png' if keep_png else 'jpg'}"


def main() -> int:
    if not SRC.is_dir():
        print(f"No {SRC.name}/ folder. Put your photos there first.")
        return 1
    try:
        import pillow_heif  # type: ignore[import-not-found]

        pillow_heif.register_heif_opener()
    except ImportError:
        pass
    OUT.mkdir(parents=True, exist_ok=True)
    built = []
    for path in sorted(SRC.iterdir()):
        if path.suffix.lower() not in EXTS:
            continue
        try:
            im = Image.open(path)
        except Exception as exc:  # noqa: BLE001
            print(f"  skipped {path.name}: {exc}")
            continue
        keep_png = path.suffix.lower() == ".png"
        im = ImageOps.exif_transpose(im)
        im.thumbnail((LONG_EDGE, LONG_EDGE), Image.Resampling.LANCZOS)
        # Rebuild from raw pixels so no EXIF/GPS/XMP/ICC text survives.
        mode = "RGBA" if keep_png and im.mode in ("RGBA", "LA", "P") else "RGB"
        im = im.convert(mode)
        clean = Image.new(mode, im.size)
        clean.putdata(list(im.getdata()))
        name = clean_name(path, keep_png)
        dest = OUT / name
        if keep_png:
            clean.save(dest, optimize=True)
        else:
            clean.save(dest, "JPEG", quality=82, optimize=True, progressive=True)
        kb = dest.stat().st_size // 1024
        built.append(name)
        print(f"  {path.name:32} -> assets/photos/{name}  ({clean.width}x{clean.height}, {kb} KB)")
    print(f"\nBuilt {len(built)} photos. Pick which ones show in assets/photos.js.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
