/* KaribuFans offline support.
   Bump VERSION after editing any file so visitors get the update. */
const VERSION = "karibufans-v6";
const CORE = [
  "./", "index.html", "styles.css", "script.js", "data.js",
  "favicon.svg", "manifest.webmanifest", "icons/icon-192.png"
];
// Photos are not pre-downloaded (saves data on first visit); they are cached the first time they are shown.

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Video is streamed with range requests: let the browser handle it (never cached, saves phone storage)
  if (url.pathname.includes("/media/") || req.headers.has("range")) return;

  // Photos and fonts: cache first (they rarely change, and save data on slow networks)
  const isImage = url.origin === location.origin && url.pathname.includes("/images/");
  const isFont = url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com";
  if (isImage || isFont) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok || res.type === "opaque") { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }))
    );
    return;
  }

  // Pages, CSS, JS: network first so updates show up, cache as fallback offline
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req, { ignoreSearch: true }).then((hit) => hit || caches.match("index.html")))
    );
  }
});
