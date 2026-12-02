/**
 * Script Principal — Joysun Printing
 * Initialisation, menu mobile accessible, cartes visuelles, observer scroll & WhatsApp
 */
(function() {
  "use strict";

  // --- 1. GESTION DU MENU MOBILE ACCESSIBLE ---
  function initMobileMenu() {
    const toggleBtn = document.querySelector(".mobile-nav-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    if (!toggleBtn || !drawer) return;

    function openMenu() {
      drawer.classList.add("open");
      drawer.setAttribute("aria-hidden", "false");
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeMenu() {
      drawer.classList.remove("open");
      drawer.setAttribute("aria-hidden", "true");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggleBtn.addEventListener("click", function() {
      if (drawer.classList.contains("open")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    document.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && drawer.classList.contains("open")) {
        closeMenu();
        toggleBtn.focus();
      }
    });

    drawer.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", closeMenu);
    });
  }

  // --- 2. CONFIGURATION WHATSAPP & COORDONNÉES DYNAMIQUES ---
  function updateFloatingWhatsApp() {
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    const defaultMsg = dict && dict.whatsapp_float ? dict.whatsapp_float.defaultMessage : "Bonjour Joysun Printing";

    let waNumber = "";
    if (window.APP_CONFIG && window.APP_CONFIG.whatsappNumber && !window.APP_CONFIG.whatsappNumber.includes("[À RENSEIGNER]")) {
      waNumber = window.APP_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
    }

    const encodedMsg = encodeURIComponent(defaultMsg);
    const targetUrl = waNumber ? `https://wa.me/${waNumber}?text=${encodedMsg}` : `https://wa.me/?text=${encodedMsg}`;

    document.querySelectorAll(".whatsapp-float, a.btn-whatsapp").forEach(btn => {
      btn.href = targetUrl;
    });
  }

  function hydrateConfigFields() {
    if (!window.APP_CONFIG) return;
    const cfg = window.APP_CONFIG;

    document.querySelectorAll("[data-config='address']").forEach(el => {
      if (cfg.address && cfg.address.details) {
        el.textContent = cfg.address.details;
      }
    });

    document.querySelectorAll("[data-config='phone-link']").forEach(el => {
      if (cfg.phoneDisplay && !cfg.phoneDisplay.includes("[À RENSEIGNER]")) {
        el.textContent = cfg.phoneDisplay;
        if (el.tagName === "A" && cfg.phoneCall) {
          el.href = `tel:${cfg.phoneCall}`;
        }
      }
    });
  }

  // --- 3. CONSTRUCTION D'UNE CARTE DE SERVICE VISUELLE (PARTAGÉE ACCUEIL & SERVICES) ---
  function buildServiceCardHTML(service, lang, index) {
    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    const title = service.title[lang] || service.title.fr;
    const desc = service.shortDesc[lang] || service.shortDesc.fr;
    const chips = service.chips ? (service.chips[lang] || service.chips.fr) : [];
    const points = service.bulletPoints[lang] || service.bulletPoints.fr;
    const equip = service.equipment[lang] || service.equipment.fr;
    const prudence = service.prudence ? (service.prudence[lang] || service.prudence.fr) : "";

    const ctaText = dict.nav.quote;
    const detailsLabel = dict.services_page.moreDetails;
    const equipPrefix = dict.services_page.equipmentPrefix;
    const prudencePrefix = dict.services_page.notePrefix;
    const categoryPrefix = dict.common.categoryPrefix;

    const chipIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const chevronSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

    const thumbsHTML = (service.thumbs && service.thumbs.length > 0)
      ? `<div class="service-thumbs">
          ${service.thumbs.slice(0, 2).map(src => `
            <div class="service-thumb">
              <img src="${src}" alt="" loading="lazy" width="52" height="38" onerror="this.style.display='none';">
            </div>
          `).join("")}
        </div>`
      : "";

    const chipsHTML = chips.slice(0, 3).map(chip => `
      <span class="service-chip">
        ${chipIconSVG}
        <span>${chip}</span>
      </span>
    `).join("");

    return `
      <article class="card service-catalog-card reveal" id="service-card-${service.id}" style="transition-delay: ${Math.min(index * 45, 220)}ms;">
        <div class="service-visual-media">
          <img src="${service.mainImage}" alt="${title}" loading="lazy" width="480" height="300" onerror="this.onerror=null; this.src='./images/machines/stamp-making-machine.webp';">
          ${thumbsHTML}
        </div>

        <div class="card-body">
          <div class="service-cat-header">
            <span class="service-cat-letter" aria-hidden="true">${service.id}</span>
            <span class="card-eyebrow">${categoryPrefix} ${service.id}</span>
            <h3 class="card-title" style="margin-bottom: 0; font-size: 1.2rem;">${title}</h3>
          </div>

          <p class="service-hook">${desc}</p>

          <div class="service-chips" aria-label="${title}">
            ${chipsHTML}
          </div>

          <details class="service-details">
            <summary>
              <span>${detailsLabel}</span>
              ${chevronSVG}
            </summary>
            <div class="service-details-body">
              <ul style="list-style: disc; padding-left: 1.15rem; margin-bottom: 0.75rem; display: flex; flex-direction: column; gap: 0.25rem;">
                ${points.map(pt => `<li>${pt}</li>`).join("")}
              </ul>
              <p style="margin-bottom: 0.35rem; font-size: 0.8125rem; color: var(--color-text);">
                <strong>${equipPrefix}</strong> ${equip}
              </p>
              ${prudence ? `<p style="margin-bottom: 0; font-size: 0.75rem; font-style: italic;"><strong>${prudencePrefix}</strong> ${prudence}</p>` : ""}
            </div>
          </details>

          <div style="margin-top: auto;">
            <a href="devis.html?category=${service.id}" class="btn btn-primary btn-full" aria-label="${ctaText} — ${title}">
              <span>${ctaText}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // --- 4. RENDU DES SERVICES PHARES (ACCUEIL : A, B, D, E) ---
  function renderFeaturedServices() {
    const container = document.getElementById("featured-services-container");
    if (!container || !window.SERVICES_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const featuredIds = ["A", "B", "D", "E"];
    const featuredServices = window.SERVICES_DATA.filter(s => featuredIds.includes(s.id));

    container.innerHTML = featuredServices.map((s, idx) => buildServiceCardHTML(s, lang, idx)).join("");
  }

  // --- 5. RENDU DU CATALOGUE COMPLET DES 10 SERVICES (SERVICES.HTML) ---
  function renderAllServices() {
    const container = document.getElementById("services-catalog-container");
    if (!container || !window.SERVICES_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    container.innerHTML = window.SERVICES_DATA.map((s, idx) => buildServiceCardHTML(s, lang, idx)).join("");
  }

  // --- 6. RENDU DE L'APERÇU DU PARC MACHINES (ACCUEIL) ---
  function renderFeaturedEquipment() {
    const container = document.getElementById("featured-equipment-container");
    if (!container || !window.EQUIPMENT_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const selectedIds = ["04", "09", "13", "14"];
    const selectedEquipments = window.EQUIPMENT_DATA.filter(e => selectedIds.includes(e.id));

    container.innerHTML = selectedEquipments.map((item, idx) => {
      const name = item.name[lang] || item.name.fr;
      const capability = item.mainCapability[lang] || item.mainCapability.fr;
      const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
      const qtyText = `${dict.common.quantityBadge} ${item.quantity}`;
      const equipLabel = dict.common.equipmentPrefix;

      return `
        <article class="card equipment-card-compact reveal" style="transition-delay: ${idx * 45}ms;">
          <div class="card-media">
            <img src="${item.image}" alt="${name}" loading="lazy" width="300" height="225" onerror="this.onerror=null; this.src='./images/machines/stamp-making-machine.webp';">
          </div>
          <div class="card-body" style="padding: 1rem;">
            <div class="equipment-meta-row">
              <span class="badge badge-primary">${equipLabel} ${item.id}</span>
              <span class="equipment-qty-pill">${qtyText}</span>
            </div>
            <h3 style="font-size: 1rem; margin-bottom: 0.5rem; line-height: 1.3;">${name}</h3>
            <p style="font-size: 0.8125rem; color: var(--color-text-muted); margin-bottom: 0;">${capability}</p>
          </div>
        </article>
      `;
    }).join("");
  }

  // --- 7. RENDU DE L'INVENTAIRE DES 14 ÉQUIPEMENTS (EQUIPEMENTS.HTML) ---
  function renderAllEquipment() {
    const container = document.getElementById("equipment-catalog-container");
    if (!container || !window.EQUIPMENT_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const families = {};
    window.EQUIPMENT_DATA.forEach(eq => {
      const famName = eq.family[lang] || eq.family.fr;
      if (!families[famName]) families[famName] = [];
      families[famName].push(eq);
    });

    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    const capabilityLabel = dict.equipment_page.capabilityLabel;
    const serviceLabel = dict.equipment_page.serviceLabel;
    const noteLabel = dict.equipment_page.noteLabel;
    const qtyLabel = dict.common.quantityBadge;
    const equipLabel = dict.common.equipmentPrefix;

    container.innerHTML = Object.keys(families).map(famName => {
      const items = families[famName];
      return `
        <section class="family-group" aria-label="${famName}">
          <div class="family-header">
            <h2 class="family-title">${famName}</h2>
            <span class="badge badge-neutral">${items.length} ${lang === "en" ? "items" : "équipements"}</span>
          </div>
          <div class="equipment-catalog-grid">
            ${items.map((item, idx) => {
              const name = item.name[lang] || item.name.fr;
              const capability = item.mainCapability[lang] || item.mainCapability.fr;
              const service = item.service[lang] || item.service.fr;
              const notes = item.notes ? (item.notes[lang] || item.notes.fr) : "";

              return `
                <article class="card equipment-catalog-card reveal" id="equipment-${item.id}" style="transition-delay: ${Math.min(idx * 45, 180)}ms;">
                  <div class="card-media">
                    <img src="${item.image}" alt="${name}" loading="lazy" width="400" height="300" onerror="this.onerror=null; this.src='./images/machines/stamp-making-machine.webp';">
                  </div>
                  <div class="card-body">
                    <div class="equipment-meta-row">
                      <span class="badge badge-primary">${equipLabel} ${item.id}</span>
                      <span class="equipment-qty-pill">${qtyLabel} ${item.quantity}</span>
                    </div>
                    <h3 style="font-size: 1.125rem; margin-bottom: 0.75rem; color: var(--color-text);">${name}</h3>
                    <div class="equipment-detail-list">
                      <div class="equipment-detail-item">
                        <strong>${capabilityLabel}</strong>
                        <span>${capability}</span>
                      </div>
                      <div class="equipment-detail-item">
                        <strong>${serviceLabel}</strong>
                        <span style="color: var(--color-text-muted);">${service}</span>
                      </div>
                      ${notes ? `
                        <div class="equipment-detail-item">
                          <strong>${noteLabel}</strong>
                          <span style="color: var(--color-text-muted); font-style: italic;">${notes}</span>
                        </div>
                      ` : ""}
                    </div>
                  </div>
                </article>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }).join("");
  }

  // --- 8. APPARITION DISCRÈTE AU SCROLL (IntersectionObserver + prefers-reduced-motion) ---
  function initScrollReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    items.forEach(el => observer.observe(el));
  }

  function initServicesMarquee() {
    const root = document.querySelector("[data-services-marquee]");
    if (!root || !window.SERVICES_DATA) return;
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const labels = window.SERVICES_DATA.map(item => item.title[lang] || item.title.fr);
    const icon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v18M3 12h18"/></svg>';
    const items = labels.map(label => `<span class="marquee-item">${label}${icon}</span>`).join("");
    root.innerHTML = `<div class="marquee-track"><div class="marquee-group">${items}</div><div class="marquee-group" aria-hidden="true">${items}</div></div>`;
    root.setAttribute("aria-label", labels.join(", "));
  }

  // --- 9. INITIALISATION GLOBALE ---
  function init() {
    initMobileMenu();
    hydrateConfigFields();
    updateFloatingWhatsApp();
    renderFeaturedServices();
    renderFeaturedEquipment();
    renderAllServices();
    renderAllEquipment();
    initScrollReveal();
    initServicesMarquee();

    window.addEventListener("languageChanged", function() {
      updateFloatingWhatsApp();
      renderFeaturedServices();
      renderFeaturedEquipment();
      renderAllServices();
      renderAllEquipment();
      initServicesMarquee();
      initScrollReveal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
