# KaribuFans — Dar es Salaam fan guide (demo)

An **unofficial**, multilingual fan guide (English · Français · Kiswahili · العربية) for football
fans visiting Dar es Salaam in June–July 2027. Plain HTML, CSS and JavaScript — no frameworks,
no build step. Works offline after the first visit.

> Unofficial fan guide. Not affiliated with CAF or the tournament organisers.
> All businesses, venues, prices and times are invented demo content.

## Files

| Path | What it is |
|------|-----------|
| `index.html` | The page |
| `styles.css` | "The Kanga" design system (colours, type, kanga borders, layout, dark mode, RTL) |
| `script.js` | Language switcher, planner, WhatsApp share, open-now, speech, converter, assistant |
| `data.js` | **Edit me** — all text in 4 languages, listings, prices, your WhatsApp number |
| `sw.js` | Offline support (bump `VERSION` after every change) |
| `images/` | Responsive photos (WebP + JPG, 480/720/960/1600 px). Originals in `images/originals/` |
| `images/gallery/` | 4:3 card-gallery photos (360/720 px) |
| `media/` | Hero video loop: 720p (16:9) and 540×960 portrait for phones, each as WebM + MP4. Original in `media/originals/` |
| `icons/`, `favicon.svg`, `manifest.webmanifest` | App icons for home-screen install |
| `og-image.jpg` | 1200×630 share image for WhatsApp / social previews |
| `tools/make-images.py` | Regenerates the photo sizes |

## Common edits

- **Your WhatsApp number for "Get featured":** `data.js` → `CONFIG.BUSINESS_WHATSAPP`
  (digits only with country code, e.g. `255712345678`).
- **Site address:** if you use a custom domain, update `CONFIG.SITE_URL` in `data.js` and the
  `canonical`, `hreflang`, `og:url`, `og:image` and `twitter:image` URLs at the top of `index.html`.
- **Listings:** `data.js` → `LISTINGS` (watch / eat / stay / drivers).
- **Any text:** `data.js` → `I18N.en`, `I18N.fr`, `I18N.sw`, `I18N.ar` (same key in each).
- **New or replaced photo:** put the JPG in `images/originals/` (lower-case name, e.g. `eat.jpg`),
  then run `pip install Pillow` and `python3 tools/make-images.py`.
- **Card galleries:** `data.js` → `GALLERY` lists 3 photo names per category; alt text in `PHOTOS`.
  To add `fans3`, `food2`, `food3`: put them in `images/originals/`, run the image script, then
  swap the names into `GALLERY`.
- **Photo credits:** `data.js` → `CREDITS.photos` (one name per photo). Named photos are listed in
  the footer; empty ones fall back to `CREDITS_FALLBACK`.
- **Demo mode:** `CONFIG.DEMO_MODE = true` shows every venue as "Open now". Set to `false` to use
  the real opening hours.
- **Hero video:** loads only after the page is ready, and never on Save-Data, 2g/3g connections or
  for people who turn off animations. To re-encode from `media/originals/dar-video.mp4`, see the ffmpeg commands below.
- After any change, bump `VERSION` in `sw.js` so returning visitors get the update.

### Re-encoding the hero video (ffmpeg)

```bash
F="[0:v]scale=1280:720,fps=25,split[a][b];[a]trim=1:10,setpts=PTS-STARTPTS[m];[b]trim=0:1,setpts=PTS-STARTPTS[h];[m][h]xfade=transition=fade:duration=1:offset=8,format=yuv420p[v]"
ffmpeg -i media/originals/dar-video.mp4 -filter_complex "$F" -map "[v]" -an -c:v libx264 -preset slow -crf 27 -movflags +faststart media/dar-hero-720.mp4
ffmpeg -i media/originals/dar-video.mp4 -filter_complex "$F" -map "[v]" -an -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 media/dar-hero-720.webm
```

For the portrait version, start the filter with `crop=ih*9/16:ih,scale=540:960` instead of
`scale=1280:720` and name the outputs `dar-hero-portrait.*`. The last second cross-fades into the
first, so the 9-second loop has no visible jump.

## Preview locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 (add `?lang=fr`, `?lang=sw` or `?lang=ar` to open a language directly).

## Publish on GitHub Pages

1. Push to the `main` branch of this repository.
2. Repository → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)` → **Save**.
3. After about a minute the site is live at `https://jamestumaini370-collab.github.io/KARIBUNI/`.

## Credits

Photos: Alex Levis (Pexels), Unsplash and Pexels contributors. Video: Peter Chilumba (Pexels).
