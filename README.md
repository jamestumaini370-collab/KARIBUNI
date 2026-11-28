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
| `media/originals/` | The uploaded hero video (`dar-video.mp4`), kept for later — not used on the site |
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
- After any change, bump `VERSION` in `sw.js` so returning visitors get the update.

## Preview locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000 (add `?lang=fr`, `?lang=sw` or `?lang=ar` to open a language directly).

## Publish on GitHub Pages

1. Push to the `main` branch of this repository.
2. Repository → **Settings → Pages** → *Deploy from a branch* → `main` / `(root)` → **Save**.
3. After about a minute the site is live at `https://jamestumaini370-collab.github.io/KARIBUNI/`.

## Photo credits

Photos: Alex Levis (Pexels), Unsplash and Pexels contributors.
