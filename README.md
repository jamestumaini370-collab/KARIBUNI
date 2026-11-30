# KaribuFans — Dar es Salaam fan guide

An **unofficial**, multilingual fan guide (English · Français · Kiswahili · العربية) for football
fans visiting Dar es Salaam in June–July 2027. Plain HTML, CSS and JavaScript — no frameworks,
no build step. Works offline after the first visit.

> Unofficial fan guide. Not affiliated with CAF or the tournament organisers.
> Prices and exchange rates are approximate — always check locally.

## Files

| Path | What it is |
|------|-----------|
| `index.html` | The page |
| `styles.css` | "The Kanga" design system (colours, type, kanga borders, layout, dark mode, RTL) |
| `script.js` | Language switcher, planner, WhatsApp share, open-now, speech, converter, assistant |
| `data.js` | **Edit me** — all text in 4 languages, listings, prices, your WhatsApp number |
| `sw.js` | Offline support (bump `VERSION` after every change) |
| `images/` | Web-ready photos (WebP + JPG). Full-size originals are kept off the repo (see below) |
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
- **New or replaced photo:** keep full-size originals in a folder on your computer (lower-case
  names: `hero.jpg`, `watch.jpg`, `eat.jpg`, `transport.jpg`), then run `pip install Pillow` and
  `python3 tools/make-images.py <that folder>`. Commit only the files it writes into `images/`.
  Originals are git-ignored so they never end up public.
- **Photo credits:** `data.js` → `PHOTO_CREDITS`.
- **Visitor counter:** `data.js` → `CONFIG.GOATCOUNTER` (your goatcounter.com code; empty = off).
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
