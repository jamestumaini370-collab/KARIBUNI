/* =========================================================
   KaribuFans — behaviour (no libraries)
   Needs data.js loaded first.
   ========================================================= */
(function () {
  "use strict";

  const LANGS = ["en", "fr", "sw", "ar"];
  const RTL = ["ar"];
  const STORAGE_KEY = "karibufans-lang";
  const START = Date.UTC(2027, 5, 18, 21, 0, 0); // 19 June 2027, 00:00 in Dar (UTC+3)
  const END = Date.UTC(2027, 6, 17, 21, 0, 0);   // end of 17 July 2027 in Dar
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let lang = "en";
  let activeTab = "eat";
  let kickoff = 20 * 60;
  const filters = { watch: false, panel: false };

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const pad = (n) => String(n).padStart(2, "0");
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  };
  const darNow = () => new Date(Date.now() + 3 * 3600e3); // UTC fields = Dar local time
  const toMin = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const fmtMin = (m) => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
  const icon = (name) => `<span class="icon-badge" aria-hidden="true"><svg><use href="#i-${name}"/></svg></span>`;

  /* ---------- opening hours ---------- */
  function openState(item) {
    const o = toMin(item.open), c = toMin(item.close);
    if (o === 0 && c >= 1440) return "always";
    if (CONFIG.DEMO_MODE) return "open"; // demo: never show a venue as closed
    const d = darNow(), now = d.getUTCHours() * 60 + d.getUTCMinutes();
    return (c > o ? now >= o && now < c : now >= o || now < c) ? "open" : "closed";
  }
  const statusHTML = (s) => s === "closed"
    ? `<span class="status status--closed">${esc(t("open.closed"))}</span>`
    : `<span class="status status--open">${esc(t(s === "always" ? "open.always" : "open.now"))}</span>`;

  /* ---------- renderers ---------- */
  /* Swipeable gallery: 3 photos, rotated per card so neighbours start on different photos */
  function galleryHTML(cat, idx, name) {
    const set = GALLERY[cat] || [];
    if (!set.length) return "";
    const photos = set.map((_, i) => set[(i + idx) % set.length]);
    const sizes = "(min-width: 1040px) 360px, (min-width: 680px) 46vw, 92vw";
    // Only the first photo loads with the card; photos 2–3 load when someone touches, hovers or swipes the gallery.
    const slides = photos.map((p, i) => {
      const a = i ? "data-" : "";
      return `<figure class="gallery__slide" aria-label="${i + 1} / ${photos.length}">
        <picture>
          <source type="image/webp" ${a}srcset="images/gallery/${p}-360.webp 360w, images/gallery/${p}-720.webp 720w" sizes="${sizes}">
          <img ${a}src="images/gallery/${p}-360.jpg" ${a}srcset="images/gallery/${p}-360.jpg 360w, images/gallery/${p}-720.jpg 720w" sizes="${sizes}"
               width="360" height="270" loading="lazy" decoding="async" alt="${esc(PHOTOS[p] || "")}">
        </picture>
      </figure>`;
    }).join("");
    return `<div class="gallery" lang="${lang}">
      <div class="gallery__track" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(t("gal.photos"))} ${esc(name)}">${slides}</div>
      <button type="button" class="gallery__btn gallery__btn--prev" data-gal="-1" aria-label="${esc(t("gal.prev"))}" disabled><svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
      <button type="button" class="gallery__btn gallery__btn--next" data-gal="1" aria-label="${esc(t("gal.next"))}"><svg aria-hidden="true"><use href="#i-arrow"/></svg></button>
      <div class="gallery__dots" aria-hidden="true">${photos.map((_, i) => `<span${i ? "" : ' class="is-on"'}></span>`).join("")}</div>
    </div>`;
  }
  function hydrateGallery(g) {
    if (!g || g.dataset.ready) return;
    g.dataset.ready = "1";
    $$("[data-srcset]", g).forEach((el) => { el.srcset = el.dataset.srcset; el.removeAttribute("data-srcset"); });
    $$("img[data-src]", g).forEach((el) => { el.src = el.dataset.src; el.removeAttribute("data-src"); });
  }
  function syncGallery(track) {
    hydrateGallery(track.parentElement);
    const g = track.parentElement, n = track.children.length;
    const i = Math.min(n - 1, Math.round(Math.abs(track.scrollLeft) / Math.max(1, track.clientWidth)));
    $$(".gallery__dots span", g).forEach((d, k) => d.classList.toggle("is-on", k === i));
    $(".gallery__btn--prev", g).disabled = i === 0;
    $(".gallery__btn--next", g).disabled = i === n - 1;
  }

  function cardHTML(item, btnKey, cat, idx) {
    const s = openState(item);
    const hours = s === "always" ? "" : `<span class="card__time"><svg aria-hidden="true"><use href="#i-clock"/></svg>${esc(item.open)}–${esc(item.close)}</span>`;
    return `<article class="card" lang="en">
      ${galleryHTML(cat, idx, item.name)}
      <div class="card__top">${icon(item.icon)}<div><h3>${esc(item.name)}</h3><p class="card__area">${esc(item.area)}</p></div></div>
      <div class="card__meta" lang="${lang}">${statusHTML(s)}${hours}${item.note ? `<span class="card__note" lang="en">${esc(item.note)}</span>` : ""}</div>
      ${item.price ? `<p class="card__price">${esc(item.price)}</p>` : ""}
      <p class="card__text">${esc(item.text)}</p>
      <ul class="tags">${item.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <button type="button" class="btn btn--wa" data-whatsapp lang="${lang}"><svg aria-hidden="true"><use href="#i-wa"/></svg><span>${esc(t(btnKey))}</span></button>
    </article>`;
  }
  function listHTML(items, btnKey, openOnly, cat) {
    const shown = openOnly ? items.filter((i) => openState(i) !== "closed") : items;
    return shown.length ? shown.map((i, k) => cardHTML(i, btnKey, cat, k)).join("") : `<p class="empty">${esc(t("empty.none"))}</p>`;
  }
  const renderWatch = () => { $("#watchList").innerHTML = listHTML(LISTINGS.watch, "btn.whatsapp", filters.watch, "watch"); };
  function renderTab() {
    const panel = $("#panel");
    panel.innerHTML = listHTML(LISTINGS[activeTab], activeTab === "drivers" ? "btn.whatsappChat" : "btn.whatsapp", filters.panel, activeTab);
    panel.setAttribute("aria-labelledby", "tab-" + activeTab);
  }
  function renderTransport() {
    $("#transportList").innerHTML = TRANSPORT.map((m) => `<li>${icon(m.icon)}<div>
      <h4>${esc(t("match." + m.key))}</h4><p>${esc(t("match." + m.key + "Text"))}</p>
      <span class="price"><small>${esc(t("match.from"))}</small>${esc(m.price)}</span></div></li>`).join("");
  }
  const canSpeak = "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
  function renderPhrases() {
    const list = $("#phraseList");
    const open = $$(".phrase[aria-expanded='true']", list).map((b) => b.dataset.i);
    list.innerHTML = PHRASES.map((p, i) => {
      const n = String(i + 1);
      return `<div class="phrase-card">
        <button type="button" class="phrase" data-i="${n}" aria-expanded="${open.includes(n)}">
          <span class="phrase__inner">
            <span class="phrase__face phrase__front">
              <strong lang="sw">${esc(p.sw)}</strong>
              <span class="phrase__say">/${esc(p.say)}/</span>
              <span class="phrase__meaning">${esc(t("sw." + n + ".meaning"))}</span>
              <span class="phrase__hint">${esc(t("sw.tap"))}</span>
            </span>
            <span class="phrase__face phrase__back">
              <strong lang="sw">${esc(p.sw)}</strong>
              <span>${esc(t("sw." + n + ".tip"))}</span>
            </span>
          </span>
        </button>
        ${canSpeak ? `<button type="button" class="speak" data-speak="${esc(p.sw)}" aria-label="${esc(t("sw.listen"))}: ${esc(p.sw)}"><svg aria-hidden="true"><use href="#i-speaker"/></svg></button>` : ""}
      </div>`;
    }).join("");
  }
  function renderPresets() {
    $("#convPresets").innerHTML = CONVERTER_PRESETS.map((p) =>
      `<button type="button" data-tsh="${p.tsh}">${esc(t(p.key))}<b>${p.tsh.toLocaleString("en-US")}</b></button>`).join("");
  }
  const CHIPS = ["transport", "watch", "money", "phrase"];
  const renderChips = () => { $("#aiChips").innerHTML = CHIPS.map((k) => `<button type="button" data-topic="${k}">${esc(t("ai.q." + k))}</button>`).join(""); };

  /* ---------- language ---------- */
  let arFontLoaded = false;
  function loadArabicFont() {
    if (arFontLoaded) return;
    arFontLoaded = true;
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;700;800&display=swap";
    document.head.appendChild(l);
  }
  function setMeta(name, value, attr = "name") {
    const el = document.querySelector(`meta[${attr}="${name}"]`);
    if (el) el.setAttribute("content", value);
  }
  const NAMES = { en: "English", fr: "Français", sw: "Kiswahili", ar: "العربية" };
  const narrow = window.matchMedia("(max-width: 519px)");
  function labelLangOptions() {
    $$("#langSelect option").forEach((o) => { o.textContent = narrow.matches ? o.value.toUpperCase() : NAMES[o.value]; });
  }
  function applyLang(next, save) {
    lang = LANGS.includes(next) ? next : "en";
    const root = document.documentElement;
    root.lang = lang;
    root.dir = RTL.includes(lang) ? "rtl" : "ltr";
    if (lang === "ar") loadArabicFont();

    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$("[data-i18n-ph]").forEach((el) => el.setAttribute("placeholder", t(el.dataset.i18nPh)));
    $$("[data-i18n-alt]").forEach((el) => el.setAttribute("alt", t(el.dataset.i18nAlt)));
    document.title = t("meta.title");
    setMeta("description", t("meta.desc"));
    $("#langSelect").value = lang;

    renderTransport(); renderWatch(); renderTab(); renderPhrases(); renderPresets(); renderChips();
    updatePlanner(false); tickCountdown(); updateFeaturedLink();
    if (save) store.set(STORAGE_KEY, lang);
  }
  function detectLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (LANGS.includes(q)) return q;
    const saved = store.get(STORAGE_KEY);
    if (LANGS.includes(saved)) return saved;
    const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.includes(nav) ? nav : "en";
  }

  /* ---------- countdown + clock ---------- */
  function tickCountdown() {
    const now = Date.now();
    if (now >= START) {
      $("#cdNums").hidden = true; $("#cdLabel").hidden = true;
      const msg = $("#cdMsg"); msg.hidden = false;
      msg.textContent = t(now >= END ? "cd.over" : "cd.live");
      return;
    }
    let s = Math.floor((START - now) / 1000);
    const d = Math.floor(s / 86400); s -= d * 86400;
    const h = Math.floor(s / 3600); s -= h * 3600;
    $("#cdD").textContent = d;
    $("#cdH").textContent = h;
    $("#cdM").textContent = pad(Math.floor(s / 60));
  }
  let lastMin = -1;
  function tick() {
    const d = darNow(), m = d.getUTCMinutes();
    if (m === lastMin) return;
    $("#darClock").textContent = pad(d.getUTCHours()) + ":" + pad(m);
    tickCountdown();
    if (lastMin !== -1 && !CONFIG.DEMO_MODE) { renderWatch(); renderTab(); } // refresh open/closed badges
    lastMin = m;
  }

  /* ---------- planner + WhatsApp share ---------- */
  const STEP_EMOJI = ["🍽️", "🚕", "🎟️", "🎉"];
  function updatePlanner(flash) {
    $("#kickoff").textContent = fmtMin(kickoff);
    const lines = [];
    $$("#timeline li").forEach((li, i) => {
      const clock = $(".timeline__clock", li);
      const time = (li.dataset.approx ? "~" : "") + fmtMin(kickoff + Number(li.dataset.offset));
      clock.textContent = time;
      if (flash && !REDUCED) { clock.classList.remove("is-flash"); void clock.offsetWidth; clock.classList.add("is-flash"); }
      lines.push(`${STEP_EMOJI[i]} ${time} — ${t("match." + li.dataset.stepKey + ".title")}`);
    });
    const text = `⚽ ${t("match.shareTitle")}\n${t("match.shareKick")}: ${fmtMin(kickoff)}\n\n${lines.join("\n")}\n\n${t("match.shareBy")} · ${CONFIG.SITE_URL}`;
    $("#sharePlan").href = "https://wa.me/?text=" + encodeURIComponent(text);
  }
  function updateFeaturedLink() {
    $("#featuredBtn").href = `https://wa.me/${CONFIG.BUSINESS_WHATSAPP}?text=${encodeURIComponent(t("biz.msg"))}`;
  }

  /* ---------- converter ---------- */
  function updateConverter() {
    const raw = Number($("#tshAmount").value.replace(/[^\d]/g, "")) || 0;
    const fmt = (v, cur) => new Intl.NumberFormat("en-US", { style: "currency", currency: cur, maximumFractionDigits: 2 }).format(v);
    $("#outUSD").textContent = fmt(raw / RATES.USD, "USD");
    $("#outEUR").textContent = fmt(raw / RATES.EUR, "EUR");
  }

  /* ---------- speech ---------- */
  let swVoice = null;
  function pickVoice() {
    try { swVoice = window.speechSynthesis.getVoices().find((v) => /^sw/i.test(v.lang)) || null; } catch (e) { swVoice = null; }
  }
  function speak(text, btn) {
    try {
      const synth = window.speechSynthesis;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      if (swVoice) u.voice = swVoice;
      u.lang = swVoice ? swVoice.lang : "sw-TZ";
      u.rate = 0.85;
      $$(".speak.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
      btn.classList.add("is-speaking");
      const done = () => btn.classList.remove("is-speaking");
      u.onend = done; u.onerror = done; setTimeout(done, 4000);
      synth.speak(u);
    } catch (e) { btn.hidden = true; }
  }

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  /* ---------- Ask KaribuFans (scripted demo) ---------- */
  let lastFocus = null;
  function addMsg(html, who) {
    const log = $("#aiLog"), el = document.createElement("div");
    el.className = "msg msg--" + who;
    el.innerHTML = html;
    log.appendChild(el);
    log.scrollTop = log.scrollHeight;
    return el;
  }
  function findTopic(q) {
    q = q.toLowerCase();
    let best = null, score = 0;
    ASSISTANT.forEach((a) => {
      const s = a.words.reduce((n, w) => n + (q.includes(w) ? 1 : 0), 0);
      if (s > score) { score = s; best = a; }
    });
    return best;
  }
  function answer(question, topic) {
    addMsg(esc(question), "user");
    const typing = addMsg('<span class="typing"><i></i><i></i><i></i></span>', "bot");
    const entry = topic ? ASSISTANT.find((a) => a.topic === topic) : findTopic(question);
    setTimeout(() => {
      typing.innerHTML = entry
        ? `${esc(t("ai.a." + entry.topic))}<br><a href="${entry.link}" data-ai-link>${esc(t("ai.go"))} →</a>`
        : esc(t("ai.a.fallback"));
      $("#aiLog").scrollTop = $("#aiLog").scrollHeight;
    }, REDUCED ? 50 : 650);
  }
  function openAI(open) {
    $("#aiPanel").hidden = !open;
    $("#aiBackdrop").hidden = !open;
    if (open) {
      lastFocus = document.activeElement;
      if (!$("#aiLog").children.length) addMsg(esc(t("ai.hello")), "bot");
      $("#aiInput").focus({ preventScroll: true });
    } else if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  /* ---------- business phone mock ---------- */
  const MOCK = {
    en: { tag: "Fresh pilau, every day", menu: "Today's menu", open: "Open today 11:00–23:00", wa: "Book on WhatsApp" },
    fr: { tag: "Pilau frais, tous les jours", menu: "Menu du jour", open: "Ouvert aujourd'hui 11:00–23:00", wa: "Réserver sur WhatsApp" },
    sw: { tag: "Pilau safi, kila siku", menu: "Menyu ya leo", open: "Wazi leo 11:00–23:00", wa: "Weka nafasi WhatsApp" },
    ar: { tag: "بيلاو طازج كل يوم", menu: "قائمة اليوم", open: "مفتوح اليوم 11:00–23:00", wa: "احجز عبر واتساب" }
  };
  let mockIdx = 0;
  function cycleMock() {
    const code = LANGS[mockIdx++ % LANGS.length], m = MOCK[code];
    const screen = $("#mockScreen");
    screen.dir = RTL.includes(code) ? "rtl" : "ltr";
    screen.lang = code; // Arabic in the preview uses the phone's built-in font (no extra download)
    $$(".mock__langs span").forEach((s) => s.classList.toggle("is-on", s.dataset.m === code));
    [["#mockTag", m.tag], ["#mockMenu", m.menu], ["#mockOpen", m.open], ["#mockWa", m.wa]].forEach(([sel, txt]) => {
      const el = $(sel);
      el.textContent = txt;
      if (!REDUCED) { el.classList.remove("mock-fade"); void el.offsetWidth; el.classList.add("mock-fade"); }
    });
  }

  /* ---------- events ---------- */
  function bind() {
    $("#langSelect").addEventListener("change", (e) => {
      applyLang(e.target.value, true);
      try { // keep ?lang= in the address so a shared link opens in the same language
        const u = new URL(location.href);
        u.searchParams.set("lang", lang);
        history.replaceState(null, "", u);
      } catch (err) { /* not allowed in some embedded previews */ }
    });
    labelLangOptions();
    if (narrow.addEventListener) narrow.addEventListener("change", labelLangOptions);

    const burger = $("#burger"), links = $("#navLinks");
    const closeMenu = () => { links.classList.remove("is-open"); burger.setAttribute("aria-expanded", "false"); };
    burger.addEventListener("click", () => burger.setAttribute("aria-expanded", String(links.classList.toggle("is-open"))));
    $$("a", links).forEach((a) => a.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      closeMenu();
      if (!$("#aiPanel").hidden) openAI(false);
    });

    // tabs
    const tabs = $$("[role='tab']");
    const select = (btn, focus) => {
      tabs.forEach((b) => { const on = b === btn; b.setAttribute("aria-selected", String(on)); b.tabIndex = on ? 0 : -1; });
      activeTab = btn.dataset.tab; renderTab();
      if (focus) btn.focus();
    };
    tabs.forEach((b, i) => {
      b.addEventListener("click", () => select(b));
      b.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        let dir = e.key === "ArrowRight" ? 1 : -1;
        if (document.documentElement.dir === "rtl") dir = -dir;
        select(tabs[(i + dir + tabs.length) % tabs.length], true);
      });
    });

    $$("[data-filter]").forEach((inp) => inp.addEventListener("change", () => {
      filters[inp.dataset.filter] = inp.checked;
      inp.dataset.filter === "watch" ? renderWatch() : renderTab();
    }));

    $$(".stepper [data-step]").forEach((b) => b.addEventListener("click", () => {
      kickoff = (kickoff + Number(b.dataset.step) + 1440) % 1440;
      updatePlanner(true);
    }));

    $("#tshAmount").addEventListener("input", (e) => {
      const raw = e.target.value.replace(/[^\d]/g, "").slice(0, 10);
      e.target.value = raw ? Number(raw).toLocaleString("en-US") : "";
      updateConverter();
    });

    // galleries: load photos 2–3 as soon as someone reaches for the gallery
    ["touchstart", "pointerover", "focusin"].forEach((type) => document.addEventListener(type, (e) => {
      const g = e.target.closest && e.target.closest(".gallery");
      if (g) hydrateGallery(g);
    }, { passive: true, capture: true }));
    // arrows + dots (scroll events don't bubble, so listen in the capture phase)
    let galRaf = 0;
    document.addEventListener("scroll", (e) => {
      const tr = e.target;
      if (!tr.classList || !tr.classList.contains("gallery__track") || galRaf) return;
      galRaf = requestAnimationFrame(() => { galRaf = 0; syncGallery(tr); });
    }, { capture: true, passive: true });

    document.addEventListener("click", (e) => {
      const gb = e.target.closest("[data-gal]");
      if (gb) {
        const tr = $(".gallery__track", gb.parentElement);
        const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
        tr.scrollBy({ left: Number(gb.dataset.gal) * tr.clientWidth * rtl, behavior: REDUCED ? "auto" : "smooth" });
        return;
      }
      const el = e.target.closest("[data-whatsapp], .speak, .phrase, [data-tsh], [data-topic], [data-ai-link], [data-open-ai]");
      if (!el) return;
      if (el.matches("[data-whatsapp]")) toast(t("toast.whatsapp"));
      else if (el.matches(".speak")) speak(el.dataset.speak, el);
      else if (el.matches(".phrase")) el.setAttribute("aria-expanded", String(el.getAttribute("aria-expanded") !== "true"));
      else if (el.matches("[data-tsh]")) { $("#tshAmount").value = Number(el.dataset.tsh).toLocaleString("en-US"); updateConverter(); }
      else if (el.matches("[data-topic]")) answer(el.textContent, el.dataset.topic);
      else if (el.matches("[data-ai-link]")) openAI(false);
      else if (el.matches("[data-open-ai]")) openAI(true);
    });
    $("#aiClose").addEventListener("click", () => openAI(false));
    $("#aiBackdrop").addEventListener("click", () => openAI(false));
    $("#aiForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#aiInput"), q = input.value.trim();
      if (!q) return;
      input.value = "";
      answer(q);
    });

    if (canSpeak) {
      pickVoice();
      if ("onvoiceschanged" in window.speechSynthesis) window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    }
  }

  /* ---------- observers: dock after hero, current nav link ---------- */
  function observe() {
    if (!("IntersectionObserver" in window)) return;
    const dock = $("#dock");
    new IntersectionObserver(([e]) => {
      const show = !e.isIntersecting;
      dock.classList.toggle("is-visible", show);
      document.body.classList.toggle("has-dock", show);
    }, { threshold: 0 }).observe($(".hero"));

    const links = $$("#navLinks a");
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => io.observe(s));
  }

  /* ---------- hero video (only on capable connections) ---------- */
  function wantsVideo() {
    if (REDUCED) return false;
    const c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (c && (c.saveData || /(^|-)(2g|3g)$/.test(c.effectiveType || ""))) return false;
    return true;
  }
  function loadHeroVideo() {
    const slot = $("#heroVideo");
    if (!slot || !wantsVideo()) return; // the photo stays
    const v = document.createElement("video");
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.autoplay = true;
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    v.preload = "auto";
    v.poster = $(".hero__media img").currentSrc || "images/hero-960.jpg";
    // Upright phones get a 540×960 portrait cut (~0.8 MB) instead of the 16:9 720p file (~1.6 MB)
    const name = window.matchMedia("(orientation: portrait)").matches ? "dar-hero-portrait" : "dar-hero-720";
    v.innerHTML = `<source src="media/${name}.webm" type="video/webm"><source src="media/${name}.mp4" type="video/mp4">`;
    v.addEventListener("playing", () => { v.classList.add("is-playing"); $(".hero").classList.add("has-video"); }, { once: true });
    v.addEventListener("error", () => v.remove(), true);
    slot.appendChild(v);
    const p = v.play(); if (p && p.catch) p.catch(() => {}); // autoplay refused: photo stays visible
    if ("IntersectionObserver" in window) { // pause when scrolled away to save battery and data
      new IntersectionObserver(([e]) => { if (e.isIntersecting) { const q = v.play(); if (q && q.catch) q.catch(() => {}); } else v.pause(); })
        .observe($(".hero"));
    }
  }
  function afterLoad(fn) {
    const go = () => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 2500 }) : setTimeout(fn, 1200));
    document.readyState === "complete" ? go() : window.addEventListener("load", go, { once: true });
  }

  /* ---------- Ken Burns on section photos only while visible ---------- */
  function observeBanners() {
    if (REDUCED || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-inview", e.isIntersecting)), { rootMargin: "0px 0px -10% 0px" });
    $$(".banner, .teaser").forEach((el) => io.observe(el));
  }

  /* ---------- photo credits from data.js ---------- */
  function renderCredits() {
    const named = Object.entries(CREDITS.photos).filter(([, who]) => who);
    const unnamed = Object.keys(CREDITS.photos).length - named.length;
    let text = "Photos: " + (named.length ? named.map(([k, who]) => `${who} (${k})`).join(", ") : CREDITS_FALLBACK);
    if (named.length && unnamed) text += "; other photos: " + CREDITS_FALLBACK;
    text += ". Video: " + CREDITS.video + ".";
    $("#credits").textContent = text;
  }

  /* ---------- offline (GitHub Pages / localhost) ---------- */
  function registerSW() {
    if (!("serviceWorker" in navigator)) return;
    if (!/^(https:\/\/[^/]+\.github\.io|http:\/\/localhost|http:\/\/127\.0\.0\.1)/.test(location.href)) return;
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }

  /* ---------- init ---------- */
  bind();
  applyLang(detectLang(), false);
  updateConverter();
  tick();
  setInterval(tick, 5000);
  cycleMock();
  if (!REDUCED) setInterval(cycleMock, 3200);
  observe();
  observeBanners();
  renderCredits();
  afterLoad(loadHeroVideo);
  registerSW();
})();
