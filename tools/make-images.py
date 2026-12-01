#!/usr/bin/env python3
"""
Make responsive web images for KaribuFans.

Original photos are NOT kept in the repository. Keep them in a folder on your
computer, named hero.jpg, watch.jpg, eat.jpg, sleep.jpg, transport.jpg (lower case).

Reads   <your folder>/<name>.jpg
Writes  images/<name>-480.webp|jpg, -720, -960, -1600  (each kept under ~250 KB)

Usage (from the repo root):   python3 tools/make-images.py ~/Pictures/karibufans
Needs Pillow:                 pip install Pillow
Only the photos in that folder are (re)made; other images are left alone.
"""
import sys
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
if len(sys.argv) < 2:
    sys.exit("Usage: python3 tools/make-images.py <folder with original photos>")
SRC = Path(sys.argv[1]).expanduser()
OUT = ROOT / "images"
WIDTHS = [480, 720, 960, 1600]
# Photos used full-width in sections (hero, banners, teaser). Others only get gallery crops.
SECTION_PHOTOS = {"hero", "watch", "eat", "sleep", "transport", "zanzibar"}
MAX_BYTES = 250 * 1024


def save_under_limit(img, path, fmt):
    """Save with the highest quality that keeps the file under MAX_BYTES."""
    for q in (82, 76, 70, 64, 58, 52, 46):
        opts = {"quality": q, "optimize": True}
        if fmt == "JPEG":
            opts["progressive"] = True
        else:
            opts["method"] = 6
        img.save(path, fmt, **opts)
        if path.stat().st_size <= MAX_BYTES:
            return q
    return q


# Extra portrait crops for phones: name -> (horizontal focus 0..1, widths)
PORTRAIT_CROPS = {"hero": (0.6, [540, 720, 900])}


def portrait_crops(name, im):
    if name not in PORTRAIT_CROPS:
        return
    focus, widths = PORTRAIT_CROPS[name]
    cw = round(im.height * 9 / 16)
    left = min(max(0, round(im.width * focus - cw / 2)), im.width - cw)
    crop = im.crop((left, 0, left + cw, im.height))
    for w in widths:
        h = round(w * 16 / 9)
        small = crop.resize((w, h), Image.LANCZOS)
        for ext, fmt in (("webp", "WEBP"), ("jpg", "JPEG")):
            path = OUT / f"{name}-portrait-{w}.{ext}"
            q = save_under_limit(small, path, fmt)
            print(f"{path.name:24} {w}x{h}  q{q}  {path.stat().st_size // 1024} KB")


# Small 4:3 crops for card galleries: images/gallery/<name>-360|720.webp|jpg
# Off: the current design has no card galleries. Set to True if you bring them back.
MAKE_GALLERY = False
GALLERY_WIDTHS = [360, 720]
GALLERY_MAX_BYTES = 90 * 1024


def gallery_crops(name, im):
    out = OUT / "gallery"
    out.mkdir(exist_ok=True)
    target = 4 / 3
    if im.width / im.height > target:          # too wide: crop the sides
        cw = round(im.height * target)
        left = (im.width - cw) // 2
        crop = im.crop((left, 0, left + cw, im.height))
    else:                                      # too tall: crop top and bottom
        ch = round(im.width / target)
        top = (im.height - ch) // 2
        crop = im.crop((0, top, im.width, top + ch))
    for w in GALLERY_WIDTHS:
        small = crop.resize((w, round(w * 3 / 4)), Image.LANCZOS)
        for ext, fmt in (("webp", "WEBP"), ("jpg", "JPEG")):
            path = out / f"{name}-{w}.{ext}"
            for q in (78, 70, 62, 54):
                opts = {"quality": q, "optimize": True}
                opts.update({"progressive": True} if fmt == "JPEG" else {"method": 6})
                small.save(path, fmt, **opts)
                if path.stat().st_size <= GALLERY_MAX_BYTES:
                    break
            note = "  (source is smaller - replace with a bigger photo)" if crop.width < w else ""
            print(f"gallery/{path.name:22} {path.stat().st_size // 1024} KB{note}")


def main():
    for src in sorted(SRC.glob("*.jpg")):
        name = src.stem.lower()
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        portrait_crops(name, im)
        if MAKE_GALLERY:
            gallery_crops(name, im)
        if name not in SECTION_PHOTOS:   # photos not used in a section don't need the large sizes
            continue
        # Never upscale. A photo smaller than every size gets one file at its own width
        # (e.g. eat-387.*); update its srcset in index.html to match, and ideally use a bigger photo.
        widths = [w for w in WIDTHS if w <= im.width] or [im.width]
        if widths == [im.width] and im.width < WIDTHS[0]:
            print(f"NOTE: {src.name} is only {im.width}px wide - it will look soft on big screens")
        for w in widths:
            h = round(im.height * w / im.width)
            small = im.resize((w, h), Image.LANCZOS)
            for ext, fmt in (("webp", "WEBP"), ("jpg", "JPEG")):
                path = OUT / f"{name}-{w}.{ext}"
                q = save_under_limit(small, path, fmt)
                print(f"{path.name:24} {w}x{h}  q{q}  {path.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
