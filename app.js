(function () {
  const LANG = (document.documentElement.lang || "de").slice(0, 2);
  const I18N = {
    de: { hi: "Hallo Carlos!", form: (n, t) => "Hallo Carlos, " + (n ? "hier ist " + n + ". " : "") + "Ich schreibe dir wegen: " + t + ".",
          cat: { supplements: "Supplement", training: "Trainingsgerät" }, buy: "Auf Amazon ansehen", soon: "Link folgt", locale: "de-DE", pause: "Video pausieren", play: "Video abspielen", menu: "Menü", close: "Schließen" },
    en: { hi: "Hi Carlos!", form: (n, t) => "Hi Carlos, " + (n ? "this is " + n + ". " : "") + "I'm writing to you about: " + t + ".",
          cat: { supplements: "Supplement", training: "Training gear" }, buy: "View on Amazon", soon: "Link coming soon", locale: "en-US", pause: "Pause video", play: "Play video", menu: "Menu", close: "Close" },
    es: { hi: "¡Hola Carlos!", form: (n, t) => "Hola Carlos, " + (n ? "soy " + n + ". " : "") + "Te escribo por: " + t + ".",
          cat: { supplements: "Suplemento", training: "Equipo de entrenamiento" }, buy: "Ver en Amazon", soon: "Enlace próximamente", locale: "es-VE", pause: "Pausar video", play: "Reproducir video", menu: "Menú", close: "Cerrar" }
  }[LANG] || null;
  if (!I18N) return;
  const L = (v) => (v && typeof v === "object") ? (v[LANG] || v.de) : v;
  const num = (window.WHATSAPP_NUMBER || "").replace(/\D/g, "");
  const waUrl = (msg) => num
    ? "https://wa.me/" + num + "?text=" + encodeURIComponent(msg)
    : "https://wa.me/?text=" + encodeURIComponent(msg);

  // WhatsApp-Links
  document.querySelectorAll(".js-wa").forEach((a) => {
    a.href = waUrl(a.dataset.msg || I18N.hi);
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Formular -> WhatsApp
  const form = document.getElementById("waform");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const topic = form.topic.value;
    const name = form.name.value.trim();
    const msg = I18N.form(name, topic);
    window.open(waUrl(msg), "_blank", "noopener");
  });

  // Navigation mobil
  const toggle = document.querySelector(".nav__toggle");
  const list = document.getElementById("nav-list");
  const setMenu = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? I18N.close : I18N.menu;
    list.classList.toggle("is-open", open);
    document.body.classList.toggle("is-locked", open);
  };
  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  list.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && list.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

  // Header-Zustand
  const header = document.querySelector(".header");
  const waFloat = document.querySelector(".wa-float");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
    if (waFloat) waFloat.classList.toggle("is-shown", window.scrollY > window.innerHeight * 0.8);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Tools rendern
  const grid = document.getElementById("tools-grid");
  const catLabel = I18N.cat;
  function renderTools(cat) {
    grid.innerHTML = "";
    window.TOOLS.filter((t) => cat === "all" || t.cat === cat).forEach((t) => {
      const el = document.createElement("article");
      el.className = "tool";
      const link = t.url
        ? '<a class="tool__link" href="' + t.url + '" target="_blank" rel="noopener sponsored">' + I18N.buy + '</a>'
        : '<span class="tool__link tool__link--soon">' + I18N.soon + '</span>';
      el.innerHTML = '<p class="tool__cat">' + catLabel[t.cat] + '</p><h3 class="tool__name">' + L(t.name) + '</h3><p class="tool__note">' + L(t.note) + "</p>" + link;
      grid.appendChild(el);
    });
  }
  const toolsTitle = document.getElementById("tools-title");
  function selectCat(cat) {
    document.querySelectorAll(".filter__btn").forEach((x) => {
      const on = x.dataset.cat === cat;
      x.classList.toggle("is-active", on); x.setAttribute("aria-pressed", String(on));
      if (on) toolsTitle.textContent = x.textContent;
    });
    renderTools(cat);
  }
  document.querySelectorAll(".filter__btn").forEach((b) => b.addEventListener("click", () => selectCat(b.dataset.cat)));

  // Tools-Fenster: nur über das Menü sichtbar
  const panel = document.getElementById("tools-panel");
  const closeBtn = panel.querySelector(".tools-panel__close");
  let lastFocus = null;
  function openTools(cat) {
    selectCat(cat || "supplements");
    lastFocus = document.activeElement;
    panel.hidden = false;
    document.body.classList.add("is-locked");
    requestAnimationFrame(() => panel.classList.add("is-open"));
    closeBtn.focus();
  }
  function closeTools() {
    panel.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    panel.hidden = true;
    try { if (/^#(supplements|training)$/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (lastFocus) lastFocus.focus();
  }
  document.querySelectorAll(".js-tools-open").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); openTools(a.dataset.cat); }));
  closeBtn.addEventListener("click", closeTools);
  panel.addEventListener("click", (e) => { if (e.target === panel) closeTools(); });
  document.addEventListener("keydown", (e) => {
    if (panel.hidden) return;
    if (e.key === "Escape") closeTools();
    if (e.key === "Tab") {
      const f = [...panel.querySelectorAll("button, a[href]")].filter((el) => el.offsetParent !== null);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // Direktlinks: ...#supplements oder ...#training
  const m = location.hash.match(/^#(supplements|training)$/);
  if (m) openTools(m[1]);

  // Partner rendern
  const pg = document.getElementById("partners-grid");
  window.PARTNERS.forEach((p) => {
    const tag = p.url ? "a" : "div";
    const el = document.createElement(tag);
    el.className = "partner" + (p.logo ? "" : " partner--empty");
    if (p.url) { el.href = p.url; el.target = "_blank"; el.rel = "noopener"; }
    el.innerHTML = p.logo ? '<img src="' + p.logo + '" alt="' + p.name + '">' : "<span>" + p.name + "</span>";
    pg.appendChild(el);
  });

  // YouTube: Video erst bei Klick laden
  document.querySelectorAll("button.video").forEach((v) => v.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + v.dataset.id + "?autoplay=1";
    f.title = v.getAttribute("aria-label");
    f.allow = "autoplay; encrypted-media; picture-in-picture";
    f.allowFullscreen = true;
    const wrap = document.createElement("div");
    wrap.className = v.className + " is-playing";
    wrap.appendChild(f);
    v.replaceWith(wrap);
  }));

  // SoundCloud: Player erst bei Klick laden (keine Cookies vorher)
  document.querySelectorAll(".js-sc").forEach((b) => b.addEventListener("click", () => {
    const f = document.createElement("iframe");
    f.src = b.dataset.src.replace("auto_play=false", "auto_play=true");
    f.title = "SoundCloud";
    f.allow = "autoplay";
    const wrap = document.createElement("div");
    wrap.className = "music__player is-playing";
    wrap.appendChild(f);
    b.replaceWith(wrap);
  }));

  // Zähler
  const c = document.querySelector(".js-count");
  if (c && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const to = +c.dataset.to, t0 = performance.now(), d = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / d), e = 1 - Math.pow(1 - p, 3);
      c.textContent = Math.round(to * e).toLocaleString(I18N.locale);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  // Sanftes Einblenden beim Scrollen (Apple-Stil, respektiert "Bewegung reduzieren")
  if ("IntersectionObserver" in window) {
    const targets = document.querySelectorAll(".section__head, .split__media, .split__text, .record, .first, .results__col, .offer, .wide, .video, .cat, .partner, .contact__inner > *");
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el, i) => {
      el.classList.add("reveal");
      const sib = el.parentElement ? [...el.parentElement.children].indexOf(el) : 0;
      el.style.transitionDelay = Math.min(sib, 4) * 70 + "ms";
      io.observe(el);
    });
  }

  // Clips: erst laden, wenn sie in die Nähe kommen; nur sichtbare spielen
  const clips = document.querySelectorAll(".clip__video");
  if (clips.length) {
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const load = (v) => { const s = v.querySelector("source[data-src]"); if (s) { s.src = s.dataset.src; s.removeAttribute("data-src"); v.load(); } };
    if (still || !("IntersectionObserver" in window)) {
      clips.forEach((v) => { v.controls = true; v.preload = "metadata"; load(v); });
    } else {
      const near = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { load(e.target); near.unobserve(e.target); } }), { rootMargin: "400px 400px" });
      const vis = new IntersectionObserver((es) => es.forEach((e) => {
        const v = e.target;
        if (e.intersectionRatio >= 0.5) { if (v._held && v._held()) return; load(v); v.muted = true; const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        else v.pause();
      }), { threshold: [0, 0.5] });
      clips.forEach((v) => {
        v.muted = true; near.observe(v); vis.observe(v);
        const fig = v.closest(".clip");
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "clip__toggle"; btn.setAttribute("aria-label", I18N.pause);
        btn.innerHTML = '<span class="hero__pause-icon" aria-hidden="true"></span>';
        fig.appendChild(btn);
        let held = false;
        const sync = () => { const paused = v.paused; btn.classList.toggle("is-paused", paused); btn.setAttribute("aria-label", paused ? I18N.play : I18N.pause); };
        v.addEventListener("play", sync); v.addEventListener("pause", sync); sync();
        const flip = () => { if (v.paused) { held = false; load(v); v.play().catch(() => {}); } else { held = true; v.pause(); } };
        btn.addEventListener("click", flip); v.addEventListener("click", flip);
        v._held = () => held;
      });
    }
  }

  // Hero-Video: Pause-Knopf, und bei "Bewegung reduzieren" nur das Standbild
  const hv = document.querySelector(".hero__video"), hp = document.querySelector(".hero__pause");
  if (hv && hp) {
    const setLabel = () => { const paused = hv.paused; hp.setAttribute("aria-label", paused ? I18N.play : I18N.pause); hp.setAttribute("aria-pressed", String(paused)); hp.classList.toggle("is-paused", paused); };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { hv.removeAttribute("autoplay"); hv.pause(); }
    hp.addEventListener("click", () => { hv.paused ? hv.play() : hv.pause(); });
    hv.addEventListener("play", setLabel); hv.addEventListener("pause", setLabel);
    hv.addEventListener("playing", () => hv.classList.add("is-ready"));
    setLabel();
    // Autoplay absichern: stumm erzwingen, sofort starten und, falls der Browser
    // blockiert (z. B. iPhone im Stromsparmodus), bei der ersten Berührung/Scroll starten.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      let userPaused = false;
      hp.addEventListener("click", () => { userPaused = !hv.paused; }, true);
      hv.muted = true; hv.defaultMuted = true; hv.playsInline = true;
      hv.setAttribute("muted", ""); hv.setAttribute("playsinline", ""); hv.setAttribute("webkit-playsinline", "");
      const tryPlay = () => { if (userPaused || !hv.paused) return; const p = hv.play(); if (p && p.catch) p.catch(() => {}); };
      tryPlay();
      hv.addEventListener("loadeddata", tryPlay, { once: true });
      hv.addEventListener("canplay", tryPlay, { once: true });
      document.addEventListener("visibilitychange", () => { if (!document.hidden) tryPlay(); });
      ["touchstart", "pointerdown", "scroll", "keydown"].forEach((ev) =>
        window.addEventListener(ev, function once() { tryPlay(); window.removeEventListener(ev, once); }, { passive: true }));
    }
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
