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
  let kickoff = 20 * 60;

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
  const fmtMin = (m) => { m = ((m % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };
  const icon = (name) => `<span class="icon-badge" aria-hidden="true"><svg><use href="#i-${name}"/></svg></span>`;

  /* WhatsApp link to the KaribuFans number with a pre-filled message (always in English, as requested) */
  const listUrl = () => `https://wa.me/${CONFIG.BUSINESS_WHATSAPP}?text=${encodeURIComponent(CONFIG.LISTING_MESSAGE)}`;
  if (/^2550+$/.test(CONFIG.BUSINESS_WHATSAPP)) console.warn("KaribuFans: set CONFIG.BUSINESS_WHATSAPP in data.js before launch.");

  /* ---------- "Coming soon" listing cards (no invented businesses) ---------- */
  const CATS = { watch: "screen", eat: "bowl", sleep: "bed", ride: "bajaji" };
  function soonHTML(cat) {
    return `<p class="soon-line"><span class="soon-badge">${esc(t("soon.badge"))}</span><a href="#business">${esc(t("soon.btn"))} <span aria-hidden="true">→</span></a></p>`;
  }
  /* Matchday plan: collapsed to the first steps on phones */
  (function () {
    const tl = document.getElementById("timeline"), btn = document.getElementById("planMore");
    if (!tl || !btn) return;
    const set = (open) => { tl.classList.toggle("timeline--collapsed", !open); btn.setAttribute("aria-expanded", open); btn.textContent = t(open ? "match.less" : "match.more"); };
    set(false);
    btn.addEventListener("click", () => set(tl.classList.contains("timeline--collapsed")));
    document.addEventListener("karibu:lang", () => set(!tl.classList.contains("timeline--collapsed")));
  })();
  const renderListings = () => Object.keys(CATS).forEach((cat) => {
    const list = (typeof VENUES !== "undefined" && VENUES[cat]) || [];
    $("#" + cat + "List").innerHTML = list.length ? placeCards(list, "place.", CATS[cat], cat) + `<div class="place-foot">${placeFoot("soon." + cat)}</div>` : soonHTML(cat);
  });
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
        ${(canSpeak || PHRASE_AUDIO[p.sw]) ? `<button type="button" class="speak" data-speak="${esc(p.sw)}" aria-label="${esc(t("sw.listen"))}: ${esc(p.sw)}"><svg aria-hidden="true"><use href="#i-speaker"/></svg></button>` : ""}
      </div>`;
    }).join("");
  }
  /* ---------- phrasebook: search + categories ---------- */
  let pbCat = "greet";
  const fold = (x) => String(x).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0652]/g, "").replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
  const pbMeaning = (p) => p[lang === "sw" ? "en" : lang] || p.en;
  /* Real places (Watch / Eat / Sleep / Unwind): call + directions buttons, click-tracked in GoatCounter */
  const ownerUrl = () => `https://wa.me/${CONFIG.BUSINESS_WHATSAPP}?text=${encodeURIComponent("Hello KaribuFans, my business is listed on karibufans.com. I would like to update or remove my listing: ")}`;
  function placeCards(items, textPrefix, ico, cat) {
    return items.map((p) => {
      const map = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.name + " Dar es Salaam") + "&query_place_id=" + p.place;
      const hrs = p.hours ? `<span class="card__time"><svg aria-hidden="true"><use href="#i-clock"/></svg>${esc(p.hours)}</span>` : "";
      const closed = p.closed ? `<span class="card__note">${esc(t("unwind.closed." + p.closed))}</span>` : "";
      return `<article class="card card--place">
        <div class="card__top">${icon(ico)}<div><h3>${esc(p.name)}</h3><p class="card__area">${esc(p.area)}</p></div></div>
        ${hrs || closed ? `<div class="card__meta">${hrs}${closed}</div>` : ""}
        <p class="card__text">${esc(t(textPrefix + p.key))}</p>
        <div class="card__actions">
          <a class="btn btn--ghost" href="tel:${p.phone}" data-goatcounter-click="${cat}-call-${p.key}"><svg aria-hidden="true"><use href="#i-phone"/></svg>${esc(t("unwind.call"))}</a>
          <a class="btn btn--sun" href="${map}" target="_blank" rel="noopener" data-goatcounter-click="${cat}-map-${p.key}"><svg aria-hidden="true"><use href="#i-pin"/></svg>${esc(t("unwind.map"))}</a>
        </div>
      </article>`;
    }).join("");
  }
  const placeFoot = (inviteKey) => `<p class="fineprint place-src">${esc(t("unwind.src"))} <a href="${ownerUrl()}" target="_blank" rel="noopener">${esc(t("unwind.owner"))}</a> · <a href="mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent("My business on KaribuFans")}" dir="ltr">${CONFIG.EMAIL}</a></p>
    <p class="soon-line"><a href="#business">${esc(t(inviteKey))} <span aria-hidden="true">→</span></a></p>`;
  function renderUnwind() {
    const box = $("#unwindList"); if (!box || typeof SPAS === "undefined") return;
    box.innerHTML = placeCards(SPAS, "unwind.", "spa", "unwind");
    const own = $("#unwindOwner"); if (own) own.href = ownerUrl();
    const soon = $("#unwindSoon"); if (soon) soon.innerHTML = `<p class="soon-line"><a href="#business">${esc(t("unwind.own"))} <span aria-hidden="true">→</span></a></p>`;
  }
  function renderTours() {
    const box = $("#tourList"); if (!box || typeof TOURS === "undefined") return;
    box.innerHTML = TOURS.map((p) => {
      const msg = encodeURIComponent(`Hello ${p.name}, I found you on KaribuFans (code ${p.code}). I'd like to ask about a city tour in Dar es Salaam.`);
      return `<article class="tour">
        <div class="tour__main">
          ${p.confirmed ? `<p class="tour__ok"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(t("tours.confirmed"))}</p>` : ""}
          <h3 class="tour__name">${esc(p.name)}</h3>
          <p class="card__area">${esc(p.area)}</p>
          <p class="tour__text">${esc(t("tours." + p.key))}</p>
          <h4 class="tour__h">${esc(t("tours.also"))}</h4>
          <ul class="tour__also">${p.also.map((a) => `<li>${esc(t("tours.t." + a))}</li>`).join("")}</ul>
          <div class="card__actions tour__actions">
            <a class="btn btn--sun" href="https://wa.me/${p.wa}?text=${msg}" target="_blank" rel="noopener" data-goatcounter-click="tours-wa-${p.key}"><svg aria-hidden="true"><use href="#i-wa"/></svg>${esc(t("tours.wa"))}</a>
            <a class="btn btn--ghost" href="tel:${p.phone}" data-goatcounter-click="tours-call-${p.key}"><svg aria-hidden="true"><use href="#i-phone"/></svg>${esc(t("unwind.call"))}</a>
            <a class="btn btn--ghost" href="${p.web}" target="_blank" rel="noopener" data-goatcounter-click="tours-web-${p.key}">${esc(t("tours.site"))}</a>
          </div>
          <p class="tour__code">${esc(t("tours.code"))}</p>
        </div>
        <div class="tour__route">
          <h4 class="tour__h tour__h--light">${esc(t("tours.route"))}</h4>
          <p class="tour__hours"><svg aria-hidden="true"><use href="#i-clock"/></svg>${esc(t("tours.hours"))}</p>
          <ol class="route">${p.stops.map((s, i) => `<li><span class="route__n">${i + 1}</span>${esc(t("tours.s." + s))}</li>`).join("")}</ol>
        </div>
      </article>`;
    }).join("");
    const f = $("#toursFoot"); if (f) f.innerHTML = placeFoot("tours.own");
  }
  function renderPhrasebook() {
    const box = $("#pbList"); if (!box) return;
    const q = fold($("#pbSearch").value);
    $("#pbCats").innerHTML = PHRASEBOOK_CATS.map((c) =>
      `<button type="button" role="tab" data-pbcat="${c}" aria-selected="${!q && c === pbCat}">${esc(t("pb.cat." + c))}</button>`).join("");
    const hits = q ? PHRASEBOOK.filter((p) => [p.sw, p.en, p.fr, p.ar].some((x) => fold(x).includes(q)))
                   : PHRASEBOOK.filter((p) => p.c === pbCat);
    box.innerHTML = hits.length ? hits.map((p) => `<li class="pb-row">
        <div><strong lang="sw">${esc(p.sw)}</strong><span class="pb-row__say">/${esc(p.say)}/</span><span class="pb-row__mean">${esc(pbMeaning(p))}</span></div>
        ${canSpeak || PHRASE_AUDIO[p.sw] ? `<button type="button" class="speak speak--sm" data-speak="${esc(p.sw)}" aria-label="${esc(t("sw.listen"))}: ${esc(p.sw)}"><svg aria-hidden="true"><use href="#i-speaker"/></svg></button>` : ""}
      </li>`).join("") : `<li class="pb-empty">${esc(t("pb.none"))}</li>`;
    const raw = $("#pbSearch").value.trim(), g = $("#pbGoogle");
    g.href = "https://translate.google.com/?sl=auto&tl=" + (lang === "sw" ? "en" : "sw") + "&op=translate" + (raw ? "&text=" + encodeURIComponent(raw) : "");
    g.textContent = raw ? t("pb.google").replace("{q}", raw.slice(0, 40)) : t("pb.googleAny");
    g.classList.toggle("is-strong", !!raw && !hits.length);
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

    renderTransport(); renderListings(); renderPhrases(); renderPhrasebook(); renderUnwind(); renderTours(); renderPresets(); renderChips();
    updatePlanner(false); tickCountdown(); setMock(lang);
    document.dispatchEvent(new Event("karibu:lang"));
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

  /* ---------- converter ---------- */
  function updateConverter() {
    const raw = Number($("#tshAmount").value.replace(/[^\d]/g, "")) || 0;
    const fmt = (v, cur) => new Intl.NumberFormat("en-US", { style: "currency", currency: cur, maximumFractionDigits: 2 }).format(v);
    $("#outUSD").textContent = "≈ " + fmt(raw / RATES.USD, "USD");
    $("#outEUR").textContent = "≈ " + fmt(raw / RATES.EUR, "EUR");
  }

  /* ---------- speech ---------- */
  let swVoice = null;
  function pickVoice() {
    try { swVoice = window.speechSynthesis.getVoices().find((v) => /^sw/i.test(v.lang)) || null; } catch (e) { swVoice = null; }
  }
  let audioEl = null;
  function speak(text, btn) {
    const file = (typeof PHRASE_AUDIO !== "undefined") && PHRASE_AUDIO[text];
    if (file) {
      try {
        if (audioEl) audioEl.pause();
        if (canSpeak) window.speechSynthesis.cancel();
        audioEl = new Audio(file);
        $$(".speak.is-speaking").forEach((b) => b.classList.remove("is-speaking"));
        btn.classList.add("is-speaking");
        const done = () => btn.classList.remove("is-speaking");
        audioEl.onended = done; audioEl.onerror = done;
        audioEl.play().catch(done);
        return;
      } catch (e) { /* fall back to the browser voice */ }
    }
    if (!canSpeak) return;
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

  /* ---------- Ask KaribuFans (scripted answers) ---------- */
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

  /* ---------- business phone mock: a clearly labelled example, no real business ---------- */
  const MOCK = {
    en: { tag: "Your tagline here", menu: "Menu & prices", open: "Opening hours", wa: "Book on WhatsApp" },
    fr: { tag: "Votre slogan ici", menu: "Menu et prix", open: "Horaires d'ouverture", wa: "Réserver sur WhatsApp" },
    sw: { tag: "Kauli mbiu yako hapa", menu: "Menyu na bei", open: "Saa za kufungua", wa: "Weka nafasi WhatsApp" },
    ar: { tag: "شعارك هنا", menu: "القائمة والأسعار", open: "ساعات العمل", wa: "احجز عبر واتساب" }
  };
  // Shows the page language by default; the EN/FR/SW/AR chips preview the others. No auto-cycling.
  function setMock(code) {
    const m = MOCK[code] || MOCK.en;
    const screen = $("#mockScreen");
    screen.dir = RTL.includes(code) ? "rtl" : "ltr";
    screen.lang = code; // Arabic here uses the phone's built-in font (no extra download)
    $$(".mock__langs button").forEach((b) => { const on = b.dataset.m === code; b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", String(on)); });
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

    // business preview language chips
    $$(".mock__langs button").forEach((b) => b.addEventListener("click", () => setMock(b.dataset.m)));

    $$(".stepper [data-step]").forEach((b) => b.addEventListener("click", () => {
      kickoff = (kickoff + Number(b.dataset.step) + 1440) % 1440;
      updatePlanner(true);
    }));

    $("#tshAmount").addEventListener("input", (e) => {
      const raw = e.target.value.replace(/[^\d]/g, "").slice(0, 10);
      e.target.value = raw ? Number(raw).toLocaleString("en-US") : "";
      updateConverter();
    });

    document.addEventListener("click", (e) => {
      const el = e.target.closest(".speak, .phrase, [data-pbcat], [data-tsh], [data-topic], [data-ai-link], [data-open-ai]");
      if (!el) return;
      if (el.matches(".speak")) speak(el.dataset.speak, el);
      else if (el.matches("[data-pbcat]")) { pbCat = el.dataset.pbcat; $("#pbSearch").value = ""; renderPhrasebook(); }
      else if (el.matches(".phrase")) el.setAttribute("aria-expanded", String(el.getAttribute("aria-expanded") !== "true"));
      else if (el.matches("[data-tsh]")) { $("#tshAmount").value = Number(el.dataset.tsh).toLocaleString("en-US"); updateConverter(); }
      else if (el.matches("[data-topic]")) answer(el.textContent, el.dataset.topic);
      else if (el.matches("[data-ai-link]")) openAI(false);
      else if (el.matches("[data-open-ai]")) openAI(true);
    });
    $("#pbSearch").addEventListener("input", renderPhrasebook);
    $("#aiClose").addEventListener("click", () => openAI(false));
    $("#aiBackdrop").addEventListener("click", () => openAI(false));
    $("#aiForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#aiInput"), q = input.value.trim();
      if (!q) return;
      input.value = "";
      answer(q);
    });

    // every "Get listed / Get featured" button goes to the same WhatsApp chat
    $$("[data-list-link]").forEach((a) => { a.href = listUrl(); });

    if (canSpeak) {
      pickVoice();
      if ("onvoiceschanged" in window.speechSynthesis) window.speechSynthesis.addEventListener("voiceschanged", pickVoice);
    }
  }

  /* ---------- observers: dock after hero, current nav link ---------- */
  function observe() {
    // "Plan my matchday" bar (phones): shown between the end of the hero and the end of the planner.
    // Hidden once you scroll past the planner; shown again when you scroll back up to it.
    const dock = $("#dock"), hero = $(".hero"), planner = $("#matchday"), header = $(".nav");
    let dockRaf = 0;
    const updateDock = () => {
      dockRaf = 0;
      const top = header.getBoundingClientRect().bottom;
      const show = hero.getBoundingClientRect().bottom <= top && planner.getBoundingClientRect().bottom > top + 80;
      dock.classList.toggle("is-visible", show);
      document.body.classList.toggle("has-dock", show);
    };
    const queueDock = () => { if (!dockRaf) dockRaf = requestAnimationFrame(updateDock); };
    window.addEventListener("scroll", queueDock, { passive: true });
    window.addEventListener("resize", queueDock);
    updateDock();
    if (!("IntersectionObserver" in window)) return;

    // Highlight the burger link and the section-bar pill for the section in the middle of the screen
    const links = $$("#navLinks a");
    const pills = $$("#secnav .pill");
    const track = $(".secnav__track");
    const setActive = (id) => {
      links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + id));
      pills.forEach((a) => {
        const on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        if (on && track.scrollWidth > track.clientWidth) { // keep the active pill visible in the bar
          const r = a.getBoundingClientRect(), tr = track.getBoundingClientRect();
          if (r.left < tr.left || r.right > tr.right) track.scrollBy({ left: r.left - tr.left - 16, behavior: REDUCED ? "auto" : "smooth" });
        }
      });
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id], main > section").forEach((s) => io.observe(s));
  }

  /* ---------- photo credits (from data.js, confirmed sources only) ---------- */
  function renderCredits() {
    const el = $("#credits");
    const done = PHOTO_CREDITS.filter((c) => c.by);
    if (!el || !done.length) { if (el) el.hidden = true; return; }
    el.innerHTML = "Photos: " + done.map((c) => {
      const label = `${esc(c.what)} — ${esc(c.by)}${c.site ? " on " + esc(c.site) : ""}`;
      return c.url ? `<a href="${esc(c.url)}" target="_blank" rel="noopener">${label}</a>` : label;
    }).join(" · ");
  }

  /* ---------- visitor counter (GoatCounter: no cookies, no personal data) ---------- */
  function loadCounter() {
    const code = CONFIG.GOATCOUNTER;
    if (!code || !/(^|\.)karibufans\.com$|\.github\.io$/.test(location.hostname)) return; // only count the live site
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", `https://${code}.goatcounter.com/count`);
    document.body.appendChild(s);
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
  observe();
  renderCredits();
  loadCounter();
  registerSW();
})();
