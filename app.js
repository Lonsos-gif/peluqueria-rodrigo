(function () {
  "use strict";

  const cfg = SALON_CONFIG;
  let activeCategory = "todos";
  let searchQuery = "";

  // Genera link de WhatsApp para Paloma con mensaje automático
  function buildWhatsAppPaloma(servicioNombre, precio) {
    const base = `https://wa.me/${cfg.whatsappPalomaNumero}`;
    const texto = servicioNombre
      ? `Hola Paloma, vi la página de ${cfg.nombre} y quiero consultar disponibilidad para: ${servicioNombre} (${precio}).`
      : `Hola Paloma, vi la página de ${cfg.nombre} y quiero consultar disponibilidad para agendar una hora.`;
    return `${base}?text=${encodeURIComponent(texto)}`;
  }

  // Configura todos los enlaces dinámicos desde datos.js
  function hydrateLinks() {
    const palomaGeneral = buildWhatsAppPaloma();

    const setHref = (id, url) => {
      const el = document.getElementById(id);
      if (el && url) el.href = url;
    };

    setHref("heroBtnRodrigo", cfg.reservaRodrigoUrl);
    setHref("cardBtnRodrigo", cfg.reservaRodrigoUrl);
    setHref("dockRodrigo", cfg.reservaRodrigoUrl);
    setHref("footerAgenda", cfg.reservaRodrigoUrl);

    setHref("heroBtnPaloma", palomaGeneral);
    setHref("cardBtnPalomaWa", palomaGeneral);
    setHref("dockPaloma", palomaGeneral);

    setHref("cardBtnPalomaCall", `tel:${cfg.telefonoSalonHref}`);
    setHref("btnCallSalon", `tel:${cfg.telefonoSalonHref}`);
    const callBtn = document.getElementById("btnCallSalon");
    if (callBtn) callBtn.textContent = `Llamar: ${cfg.telefonoSalonMostrar}`;

    setHref("igTopLink", cfg.instagramUrl);
    setHref("footerIg", cfg.instagramUrl);
    setHref("footerFb", cfg.facebookUrl);
    setHref("btnGoogleMaps", cfg.googleMapsUrl);
    setHref("btnWaze", cfg.wazeUrl);

    const addressEl = document.getElementById("addressText");
    if (addressEl) addressEl.textContent = cfg.direccion;

    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  // Calcula en tiempo real si el salón está abierto según hora oficial de Chile
  function updateOpenStatus() {
    const pill = document.getElementById("statusPill");
    const text = document.getElementById("statusText");
    if (!pill || !text) return;

    try {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Santiago",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      });

      const parts = Object.fromEntries(
        formatter.formatToParts(now).map((p) => [p.type, p.value])
      );
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayNum = dayMap[parts.weekday];
      const currentHour = Number(parts.hour) + Number(parts.minute) / 60;
      const rule = cfg.horariosReglas[dayNum];

      if (rule && currentHour >= rule.abre && currentHour < rule.cierra) {
        const cierreTexto = `${String(Math.floor(rule.cierra)).padStart(2, "0")}:${rule.cierra % 1 ? "30" : "00"}`;
        pill.classList.add("is-open");
        text.textContent = `Abierto hoy hasta las ${cierreTexto} · Puente Alto`;
      } else {
        pill.classList.add("is-closed");
        text.textContent = "Cerrado ahora · Mar–Vie 09:00–17:30 · Sáb 08:00–17:30";
      }
    } catch (_) {
      text.textContent = "Puente Alto · Mar–Vie 09:00–17:30 · Sáb 08:00–17:30";
    }
  }

  // Renderiza la tabla de horarios
  function renderHours() {
    const list = document.getElementById("hoursList");
    if (!list) return;
    list.innerHTML = cfg.horariosTexto
      .map(
        (h) => `
      <div class="hours-row">
        <dt>${h.dias}</dt>
        <dd>${h.horas}</dd>
      </div>`
      )
      .join("");
  }

  // Renderiza las pestañas de categorías
  function renderTabs() {
    const container = document.getElementById("categoryTabs");
    if (!container) return;

    const tabs = [{ id: "todos", nombre: "Todos" }, ...cfg.categorias];
    container.innerHTML = tabs
      .map(
        (t) => `
      <button
        type="button"
        role="tab"
        class="tab-btn ${activeCategory === t.id ? "is-active" : ""}"
        aria-selected="${activeCategory === t.id}"
        data-category="${t.id}"
      >${t.nombre}</button>`
      )
      .join("");

    container.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderTabs();
        renderServices();
      });
    });
  }

  // Renderiza la lista de servicios filtrada
  function renderServices() {
    const container = document.getElementById("servicesContainer");
    if (!container) return;

    const term = searchQuery.trim().toLowerCase();
    const visibleCategories = cfg.categorias
      .filter((cat) => activeCategory === "todos" || cat.id === activeCategory)
      .map((cat) => {
        const filtered = cat.servicios.filter((s) => {
          if (!term) return true;
          return (
            s.nombre.toLowerCase().includes(term) ||
            s.detalle.toLowerCase().includes(term) ||
            cat.nombre.toLowerCase().includes(term)
          );
        });
        return { ...cat, servicios: filtered };
      })
      .filter((cat) => cat.servicios.length > 0);

    if (visibleCategories.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <p>No encontramos servicios con "<strong>${searchQuery.replace(/</g, "&lt;")}</strong>".</p>
          <p>Prueba buscando otra palabra o escríbenos directo por WhatsApp.</p>
        </div>`;
      return;
    }

    container.innerHTML = visibleCategories
      .map((cat) => {
        const isRodrigo = cat.especialista === "rodrigo";
        const pillClass = isRodrigo ? "pill-rodrigo" : "pill-paloma";
        const pillLabel = isRodrigo ? "Agenda Online · Rodrigo" : "WhatsApp · Paloma";

        const cardsHtml = cat.servicios
          .map((s) => {
            const ctaUrl = isRodrigo
              ? cfg.reservaRodrigoUrl
              : buildWhatsAppPaloma(s.nombre, s.precio);
            const ctaText = isRodrigo ? "Agendar hora →" : "Reservar por WhatsApp →";
            const ctaClass = isRodrigo ? "cta-rodrigo" : "cta-paloma";
            const whoText = isRodrigo ? "Atiende Rodrigo" : "Atiende Paloma";

            return `
            <article class="service-card ${s.destacado ? "is-featured" : ""}">
              <div>
                <div class="service-top">
                  <h4 class="service-name">${s.nombre}</h4>
                  <span class="service-price">${s.precio}</span>
                </div>
                <p class="service-detail">${s.detalle}</p>
              </div>
              <div class="service-footer">
                <span class="service-who">${whoText}</span>
                <a href="${ctaUrl}" target="_blank" rel="noopener" class="service-cta ${ctaClass}">
                  ${ctaText}
                </a>
              </div>
            </article>`;
          })
          .join("");

        return `
        <div class="category-block">
          <div class="category-header">
            <div>
              <h3>${cat.nombre}</h3>
              <p class="category-desc">${cat.descripcion}</p>
            </div>
            <span class="specialist-pill ${pillClass}">${pillLabel}</span>
          </div>
          <div class="services-grid">${cardsHtml}</div>
        </div>`;
      })
      .join("");
  }

  // Renderiza la galería (con fotos si existen, o tarjetas editoriales livianas hacia Instagram)
  function renderGallery() {
    const grid = document.getElementById("galleryGrid");
    if (!grid) return;

    grid.innerHTML = cfg.galeria
      .map((item) => {
        const hasImg = Boolean(item.imagen && item.imagen.trim() !== "");
        return `
        <a href="${cfg.instagramUrl}" target="_blank" rel="noopener" class="gallery-item acento-${item.acento} ${hasImg ? "has-img" : ""}">
          ${hasImg ? `<img src="${item.imagen}" alt="${item.titulo}" loading="lazy" decoding="async">` : ""}
          <div class="gallery-caption">
            <small>${item.etiqueta}</small>
            <strong>${item.titulo}</strong>
          </div>
        </a>`;
      })
      .join("");
  }

  // Menú móvil y carga bajo demanda de Google Maps
  function bindInteractions() {
    const searchInput = document.getElementById("serviceSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderServices();
      });
    }

    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener("click", () => {
        const isOpen = !mobileMenu.hidden;
        mobileMenu.hidden = isOpen;
        menuToggle.setAttribute("aria-expanded", String(!isOpen));
      });
      mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          mobileMenu.hidden = true;
          menuToggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    const loadMapBtn = document.getElementById("loadMapBtn");
    const mapBox = document.getElementById("mapBox");
    if (loadMapBtn && mapBox) {
      loadMapBtn.addEventListener("click", () => {
        mapBox.innerHTML = `<iframe title="Mapa de Peluquería Rodrigo Paris en Puente Alto" src="${cfg.googleMapsEmbedUrl}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
      });
    }
  }

  hydrateLinks();
  updateOpenStatus();
  renderHours();
  renderTabs();
  renderServices();
  renderGallery();
  bindInteractions();
})();
