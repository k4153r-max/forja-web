(() => {
  const SUCCESS = "Lo leemos y te escribimos en menos de 24 horas hábiles.";
  const PRODUCTOS = [
    "General",
    "Prueba 14 dias",
    "ETEMEN Agenda",
    "ETEMEN Salones",
    "ETEMEN Taller",
    "ETEMEN Comercio",
    "ETEMEN Ferreteria",
    "ETEMEN Almacen",
    "ETEMEN Botilleria",
    "Desarrollo Web",
    "Hojear",
    "indago",
  ];

  /* Alias para compatibilidad con enlaces antiguos (?producto=Nexo...) */
  const PRODUCTO_ALIAS = {
    "Nexo Trial": "Prueba 14 dias",
    "Prueba 14 días": "Prueba 14 dias",
    "ETEMEN Trial": "Prueba 14 dias",
    "Nexo": "ETEMEN Agenda",
    "Nexo Servicios": "ETEMEN Salones",
    "ETEMEN Servicios": "ETEMEN Salones",
    "Nexo Taller": "ETEMEN Taller",
    "Nexo Comercio": "ETEMEN Comercio",
    "Nexo Ferreteria": "ETEMEN Ferreteria",
    "ETEMEN Ferretería": "ETEMEN Ferreteria",
    "Nexo Almacen": "ETEMEN Almacen",
    "ETEMEN Almacén": "ETEMEN Almacen",
    "ETEMEN Minimarket": "ETEMEN Almacen",
    "Nexo Botilleria": "ETEMEN Botilleria",
    "ETEMEN Botillería": "ETEMEN Botilleria",
    "Hojear Plus": "Hojear",
  };

  /* Mapa nuevo -> antiguo para no romper el Worker etemen-contacto si el sitio
     se publica antes de desplegar api/src/index.js. El Worker actualizado acepta ambos. */
  const API_PRODUCTO_MAP = {
    "Prueba 14 dias": "Nexo Trial",
    "ETEMEN Agenda": "Nexo",
    "ETEMEN Salones": "Nexo Servicios",
    "ETEMEN Taller": "Nexo Taller",
    "ETEMEN Comercio": "Nexo Comercio",
    "ETEMEN Ferreteria": "Nexo Ferreteria",
    "ETEMEN Almacen": "Nexo Almacen",
    "ETEMEN Botilleria": "Nexo Botilleria",
    "Desarrollo Web": "General",
  };

  const params = new URLSearchParams(location.search);
  const source = params.get("src") || params.get("utm_source") || params.get("ref") || "directo";

  function slug(v) {
    return String(v || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "na";
  }

  function resolveProducto(raw) {
    const clean = String(raw || "").replace(/\+/g, " ").trim();
    if (!clean) return "";
    if (PRODUCTOS.includes(clean)) return clean;
    if (PRODUCTO_ALIAS[clean]) return PRODUCTO_ALIAS[clean];
    const lower = clean.toLowerCase();
    const aliasKey = Object.keys(PRODUCTO_ALIAS).find((k) => k.toLowerCase() === lower);
    if (aliasKey) return PRODUCTO_ALIAS[aliasKey];
    const direct = PRODUCTOS.find((p) => p.toLowerCase() === lower);
    return direct || clean;
  }

  if (params.get("enviado") === "1") {
    const card = document.querySelector(".contact-card");
    if (card) {
      card.innerHTML = `<div class="contact-success"><h2>Recibido.</h2><p>${SUCCESS}</p><p class="contact-hint">También te escribimos al correo que nos diste.</p></div>`;
    }
    return;
  }

  const form = document.querySelector("[data-contact-form]");
  if (!form) return;

  const productoSel = form.querySelector("[name=producto]");
  const rubroSel = form.querySelector("[name=rubro]");
  if (productoSel && params.get("producto")) {
    const want = resolveProducto(params.get("producto"));
    const match = Array.from(productoSel.options).find((o) => o.value === want);
    if (match) productoSel.value = match.value;
  }
  if (rubroSel && params.get("rubro")) {
    const want = params.get("rubro").replace(/\+/g, " ").trim();
    const opt = Array.from(rubroSel.options).find((o) => o.value === want);
    if (opt) rubroSel.value = opt.value;
  }

  const err = document.createElement("p");
  err.className = "form-error";
  err.hidden = true;
  form.appendChild(err);

  const endpoint =
    form.dataset.api ||
    (location.hostname === "localhost" || location.hostname === "127.0.0.1"
      ? "/api/contacto"
      : "https://api.etemen.cl/api/contacto");

  form.addEventListener("submit", async (ev) => {
    ev.preventDefault();
    err.hidden = true;
    const btn = form.querySelector("[type=submit]");
    if (btn) btn.disabled = true;

    const data = new FormData(form);
    const telefono = String(data.get("telefono") || "").replace(/[\r\n]+/g, " ").trim().slice(0, 40);
    const productoElegido = resolveProducto(data.get("producto") || "General") || "General";
    const productoApi = API_PRODUCTO_MAP[productoElegido] || productoElegido;

    let mensaje = String(data.get("mensaje") || "").trim();
    if (productoElegido === "Desarrollo Web" && mensaje && !/^\[Desarrollo Web\]/i.test(mensaje)) {
      mensaje = ("[Desarrollo Web] " + mensaje).slice(0, 4000);
    }
    if (telefono) {
      const nota = "Teléfono o WhatsApp: " + telefono;
      mensaje = (mensaje ? mensaje + "\n\n" + nota : nota).slice(0, 4000);
    }
    const payload = {
      nombre: String(data.get("nombre") || "").trim(),
      correo: String(data.get("correo") || data.get("email") || "").trim(),
      empresa: String(data.get("empresa") || "").trim(),
      rubro: String(data.get("rubro") || "").trim(),
      producto: productoApi,
      mensaje,
      empresa_web: String(data.get("empresa_web") || ""),
      "cf-turnstile-response": String(data.get("cf-turnstile-response") || ""),
    };

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.status === 201) {
        var eventPath = "/contacto-evento/" + slug(productoElegido) + "/" + slug(source);
        if (window.etemenVisitas && typeof window.etemenVisitas.ping === "function") {
          window.etemenVisitas.ping({ kind: "page", path: eventPath, force: true }).catch(function () {});
        } else {
          try {
            fetch("https://api.etemen.cl/api/visita", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ path: eventPath, kind: "page" }),
              keepalive: true,
            }).catch(function () {});
          } catch (_) {}
        }
        if (payload.empresa_web) {
          const done = document.createElement("div");
          done.className = "contact-success";
          done.innerHTML = `<h2>Recibido.</h2><p>${SUCCESS}</p>`;
          form.replaceWith(done);
          return;
        }
        const first = payload.nombre.split(/\s+/)[0] || "";
        const hello = first ? `Hola ${first},` : "Hola,";
        const ack = [
          hello,
          "",
          "Recibimos tu mensaje. Lo leemos y te escribimos en menos de 24 horas hábiles.",
          "",
          "No hace falta que respondas este correo. Si quieres agregar algo, responde acá o escribe a hola@etemen.cl.",
          "",
          "—",
          "ETEMEN",
          "Software con fundamento",
          "https://etemen.cl",
        ].join("\n");
        const addHidden = (name, value) => {
          let el = form.querySelector(`[name="${name}"]`);
          if (!el) {
            el = document.createElement("input");
            el.type = "hidden";
            el.name = name;
            form.appendChild(el);
          }
          el.value = value;
        };
        addHidden("email", payload.correo);
        addHidden("_replyto", payload.correo);
        addHidden("_subject", "Recibimos tu mensaje — ETEMEN");
        addHidden("_template", "box");
        addHidden("_autoresponse", ack);
        addHidden("_next", `${location.origin}/contacto/?enviado=1`);
        addHidden("_honey", "");
        form.action = "https://formsubmit.co/hola@etemen.cl";
        form.method = "POST";
        form.removeAttribute("data-contact-form");
        form.submit();
        return;
      }
      if (res.status === 429) {
        err.textContent = "Demasiados intentos. Espera una hora o escribe a hola@etemen.cl.";
      } else {
        err.textContent = "No se pudo enviar. Escríbenos a hola@etemen.cl.";
      }
      err.hidden = false;
    } catch (_) {
      err.textContent = "No se pudo enviar. Escríbenos a hola@etemen.cl.";
      err.hidden = false;
    } finally {
      if (btn) btn.disabled = false;
    }
  });
})();
