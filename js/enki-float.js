/* Enki — acceso flotante a la página de contacto de ETEMEN.
   El canal del sitio es /contacto/ (formulario y hola@etemen.cl).
   No se muestra en el panel interno, el lector ni las demos de clientes. */
(() => {
  const path = location.pathname.replace(/\/index\.html$/, "/");
  if (/^\/visitas(\/|$)/.test(path)) return;
  if (/^\/biblioteca(\/|$)/.test(path)) return;
  if (/^\/demos\/.+/.test(path)) return;
  if (document.querySelector("[data-enki-float]")) return;

  const HREF = "/contacto/";
  const KEY = "etemen-enki-min";

  const root = document.createElement("div");
  root.className = "enki-float";
  root.setAttribute("data-enki-float", "");
  root.style.visibility = "hidden";
  root.innerHTML =
    '<div class="enki-float-bubble" id="enki-float-msg">' +
      '<a href="' + HREF + '">Contacto aquí</a>' +
      '<button type="button" class="enki-float-x" aria-label="Minimizar mensaje de contacto" aria-controls="enki-float-msg" aria-expanded="true">' +
        '<span aria-hidden="true">×</span>' +
      "</button>" +
    "</div>" +
    '<a class="enki-float-mascot" href="' + HREF + '" aria-label="Contacto aquí">' +
      '<span class="enki-float-bob">' +
        "<picture>" +
          '<source srcset="/assets/mascot/enki-saludo.webp" type="image/webp">' +
          '<img src="/assets/mascot/enki-saludo.png" alt="" width="420" height="477" decoding="async">' +
        "</picture>" +
      "</span>" +
    "</a>";
  document.body.appendChild(root);

  const bubble = root.querySelector(".enki-float-bubble");
  const closeBtn = root.querySelector(".enki-float-x");
  const mascot = root.querySelector(".enki-float-mascot");
  const img = root.querySelector("img");
  const footer = document.querySelector("footer");

  let minimized = false;
  try { minimized = sessionStorage.getItem(KEY) === "1"; } catch (_) {}
  if (minimized) {
    root.classList.add("is-min");
    bubble.hidden = true;
    closeBtn.setAttribute("aria-expanded", "false");
  }

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.querySelectorAll('a[href="' + HREF + '"]').forEach((a) => {
    a.addEventListener("click", (event) => {
      const here = location.pathname.replace(/\/index\.html$/, "/");
      if (here !== "/contacto/" && here !== "/contacto") return;
      const form = document.querySelector("[data-contact-form]");
      if (!form) return;
      event.preventDefault();
      form.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
      const field = form.querySelector("input:not(.hp-field), textarea, select");
      if (field) field.focus();
    });
  });

  if (footer && !footer.dataset.enkiPad) {
    footer.dataset.enkiPad = getComputedStyle(footer).paddingBottom || "0px";
  }

  const mobileMq = window.matchMedia("(max-width: 640px)");

  function syncPad() {
    const h = Math.max(root.offsetHeight || 0, mobileMq.matches ? 48 : 0);
    const extra = mobileMq.matches ? 28 : 18;
    document.documentElement.style.setProperty("--enki-clear", Math.ceil(h + extra) + "px");
    if (!footer) return;
    footer.style.paddingBottom = "calc(" + footer.dataset.enkiPad + " + var(--enki-clear))";
  }

  const blockers = "footer a, footer button, .contact-aside a, button, .btn, .terminal-action-btn, .nav-cta, input, select, textarea";
  const mobileBlocks = [
    "a", "button", "input", "select", "textarea", "label", "summary",
    "[role='button']", ".btn", ".nav-cta", ".terminal-action-btn",
    ".cyber-btn", ".cyber-nav-cta", ".option-card-label",
    ".status-chip", ".agenda-status", ".agenda-tag", ".agenda-sample-badge",
    ".tag", ".tech-tag", ".pill", ".hud-pill", ".badge", ".chip",
    ".d-sticky-book", ".wa-float", ".shot-frame", "img", "svg", "video", "iframe"
  ].join(", ");

  const textRange = document.createRange();
  const SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEMPLATE: 1, TEXTAREA: 1, OPTION: 1 };

  function overlaps(a, b) {
    return a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom;
  }

  function isElementVisible(el) {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && parseFloat(cs.opacity) > 0.02;
  }

  function hasMobileCollision(base) {
    const pad = 8;
    const box = {
      left: base.left - pad,
      top: base.top - pad,
      right: base.right + pad,
      bottom: base.bottom + pad
    };

    const vw = window.innerWidth || 0;
    const vh = window.innerHeight || 0;

    const nodes = document.querySelectorAll(mobileBlocks);
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (root.contains(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      if (el.tagName === "svg" && r.width > vw * 0.9 && r.height > vh * 0.9) continue;
      if (!overlaps(r, box)) continue;
      if (isElementVisible(el)) return true;
    }

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue || !/\S/.test(node.nodeValue)) continue;
      const parent = node.parentElement;
      if (!parent || SKIP_TAGS[parent.tagName] || root.contains(parent)) continue;
      const pr = parent.getBoundingClientRect();
      if (pr.width < 1 || pr.height < 1 || !overlaps(pr, box)) continue;
      if (!isElementVisible(parent)) continue;
      textRange.selectNodeContents(node);
      const rects = textRange.getClientRects();
      for (let j = 0; j < rects.length; j++) {
        const r = rects[j];
        if (r.width < 1 || r.height < 1) continue;
        if (overlaps(r, box)) return true;
      }
    }
    return false;
  }

  function setOccluded(occluded) {
    root.classList.toggle("is-occluded", occluded);
    if (occluded) {
      root.setAttribute("aria-hidden", "true");
      mascot.setAttribute("tabindex", "-1");
    } else {
      root.removeAttribute("aria-hidden");
      mascot.removeAttribute("tabindex");
    }
  }

  function avoid() {
    root.style.translate = "0 0";
    const base = root.getBoundingClientRect();
    if (!base.width || !base.height) return;

    if (mobileMq.matches) {
      setOccluded(hasMobileCollision(base));
      return;
    }

    setOccluded(false);
    const nodes = document.querySelectorAll(blockers);
    let shift = 0;
    for (let pass = 0; pass < 5; pass++) {
      const top = base.top - shift;
      const bottom = base.bottom - shift;
      let next = shift;
      nodes.forEach((el) => {
        if (root.contains(el)) return;
        if (el.closest("header, .nav, .cyber-nav, .hnav")) return;
        const r = el.getBoundingClientRect();
        if (r.width < 8 || r.height < 8 || r.height > 80) return;
        if (r.right <= base.left || r.left >= base.right || r.bottom <= top || r.top >= bottom) return;
        const need = base.bottom - r.top + 12;
        if (need > next) next = need;
      });
      if (next === shift) break;
      shift = next;
    }
    const max = Math.max(0, base.top - 80);
    if (shift > max) shift = max;
    if (shift > 0) root.style.translate = "0 " + (-Math.round(shift)) + "px";
  }

  let ticking = false;
  function schedule() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      avoid();
    });
  }

  closeBtn.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    root.classList.add("is-min");
    bubble.hidden = true;
    closeBtn.setAttribute("aria-expanded", "false");
    try { sessionStorage.setItem(KEY, "1"); } catch (_) {}
    mascot.focus();
    syncPad();
    schedule();
  });

  let revealed = false;
  function reveal() {
    if (revealed) return;
    revealed = true;
    syncPad();
    avoid();
    root.style.visibility = "";
    root.classList.add("is-ready");
    schedule();
  }

  if (img) img.addEventListener("load", () => { syncPad(); avoid(); });
  window.addEventListener("scroll", () => { avoid(); }, { passive: true });
  window.addEventListener("resize", () => { syncPad(); schedule(); });
  window.addEventListener("orientationchange", () => { syncPad(); schedule(); });
  document.addEventListener("click", () => { window.setTimeout(avoid, 60); }, { passive: true });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => { syncPad(); schedule(); });
  }
  if (window.ResizeObserver) {
    const ro = new ResizeObserver(() => schedule());
    ro.observe(document.body);
  }

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "/css/enki-float-v2.css";
  css.setAttribute("data-enki", "");
  let cssState = "wait";
  css.addEventListener("load", () => { cssState = "ok"; reveal(); });
  css.addEventListener("error", () => { cssState = "err"; root.remove(); });
  document.head.appendChild(css);
  window.setTimeout(() => {
    if (cssState === "err") return;
    if (cssState === "ok" || css.sheet) reveal();
  }, 60);
})();
