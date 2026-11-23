/**
 * Script Principal — Joysun Printing
 * Initialisation, menu mobile accessible, rendu dynamique bilingue & WhatsApp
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
      toggleBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeMenu() {
      drawer.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggleBtn.addEventListener("click", function() {
      const isOpen = drawer.classList.contains("open");
      if (isOpen) {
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

  // --- 2. CONFIGURATION DU BOUTON WHATSAPP FLOTTANT & LIENS WHATSAPP ---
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

    // Mise à jour du bouton flottant et de tous les boutons WhatsApp de contact
    document.querySelectorAll(".whatsapp-float, a.btn-whatsapp").forEach(btn => {
      btn.href = targetUrl;
    });
  }

  // --- 3. RENDU DES SERVICES PHARES (PAGE D'ACCUEIL) ---
  function renderFeaturedServices() {
    const container = document.getElementById("featured-services-container");
    if (!container || !window.SERVICES_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const featuredIds = ["A", "B", "D", "E"];
    const featuredServices = window.SERVICES_DATA.filter(s => featuredIds.includes(s.id));

    const checkIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    container.innerHTML = featuredServices.map(service => {
      const title = service.title[lang] || service.title.fr;
      const desc = service.shortDesc[lang] || service.shortDesc.fr;
      const points = service.bulletPoints[lang] || service.bulletPoints.fr;
      const equip = service.equipment[lang] || service.equipment.fr;
      const ctaText = lang === "en" ? "Request a quote for this service" : "Demander un devis pour ce service";
      const equipPrefix = lang === "en" ? "Produced with:" : "Réalisé avec :";

      return `
        <article class="card service-card-preview" id="service-preview-${service.id}">
          <div class="card-body">
            <div class="service-card-header">
              <div class="service-card-icon">
                ${service.icon}
              </div>
              <div>
                <span class="badge badge-neutral">${lang === "en" ? "Category" : "Catégorie"} ${service.id}</span>
                <h3 class="card-title" style="margin-top: 4px; font-size: 1.125rem;">${title}</h3>
              </div>
            </div>
            
            <p class="card-text">${desc}</p>
            
            <ul class="service-bullet-list">
              ${points.map(pt => `
                <li class="service-bullet-item">
                  ${checkIconSVG}
                  <span>${pt}</span>
                </li>
              `).join("")}
            </ul>

            <div class="service-equipment-note">
              <strong>${equipPrefix}</strong> ${equip}
            </div>

            <div style="margin-top: auto;">
              <a href="devis.html?category=${service.id}" class="btn btn-secondary btn-full" aria-label="${ctaText} - ${title}">
                <span>${ctaText}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // --- 4. RENDU DE L'APERÇU DU PARC MACHINES (PAGE D'ACCUEIL) ---
  function renderFeaturedEquipment() {
    const container = document.getElementById("featured-equipment-container");
    if (!container || !window.EQUIPMENT_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const selectedIds = ["04", "09", "13", "14"];
    const selectedEquipments = window.EQUIPMENT_DATA.filter(e => selectedIds.includes(e.id));

    container.innerHTML = selectedEquipments.map(item => {
      const name = item.name[lang] || item.name.fr;
      const capability = item.mainCapability[lang] || item.mainCapability.fr;
      const qtyText = lang === "en" ? `Qty: ${item.quantity}` : `Qté : ${item.quantity}`;
      const equipLabel = lang === "en" ? "Equipment" : "Équipement";

      return `
        <article class="card equipment-card-compact">
          <div class="card-media">
            <img src="${item.image}" alt="${name}" loading="lazy" width="300" height="225" onerror="this.onerror=null; this.src='./images/machines/stamp-making-machine.svg';">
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

  // --- 5. RENDU DU CATALOGUE COMPLET DES 10 SERVICES (PAGE SERVICES.HTML) ---
  function renderAllServices() {
    const container = document.getElementById("services-catalog-container");
    if (!container || !window.SERVICES_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const checkIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;

    container.innerHTML = window.SERVICES_DATA.map(service => {
      const title = service.title[lang] || service.title.fr;
      const desc = service.shortDesc[lang] || service.shortDesc.fr;
      const points = service.bulletPoints[lang] || service.bulletPoints.fr;
      const equip = service.equipment[lang] || service.equipment.fr;
      const prudence = service.prudence ? (service.prudence[lang] || service.prudence.fr) : "";
      const ctaText = lang === "en" ? "Request a quote for this service" : "Demander un devis pour ce service";
      const equipPrefix = lang === "en" ? "Produced with:" : "Réalisé avec :";
      const prudencePrefix = lang === "en" ? "Technical note:" : "Note technique :";

      return `
        <article class="card service-catalog-card" id="service-card-${service.id}">
          <div class="card-body">
            <div class="service-card-header">
              <div class="service-card-icon">
                ${service.icon}
              </div>
              <div>
                <span class="badge badge-primary">${lang === "en" ? "Category" : "Catégorie"} ${service.id}</span>
                <h2 class="card-title" style="margin-top: 4px; font-size: 1.25rem;">${title}</h2>
              </div>
            </div>

            <p class="card-text">${desc}</p>

            <ul class="service-bullet-list">
              ${points.map(pt => `
                <li class="service-bullet-item">
                  ${checkIconSVG}
                  <span>${pt}</span>
                </li>
              `).join("")}
            </ul>

            <div class="service-equipment-note">
              <strong>${equipPrefix}</strong> ${equip}
            </div>

            ${prudence ? `
              <div style="font-size: 0.75rem; color: var(--color-text-muted); margin-bottom: 1.5rem; font-style: italic;">
                <strong>${prudencePrefix}</strong> ${prudence}
              </div>
            ` : ""}

            <div style="margin-top: auto;">
              <a href="devis.html?category=${service.id}" class="btn btn-primary btn-full" aria-label="${ctaText} - ${title}">
                <span>${ctaText}</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // --- 6. RENDU DE L'INVENTAIRE DES 14 ÉQUIPEMENTS (PAGE EQUIPEMENTS.HTML) ---
  function renderAllEquipment() {
    const container = document.getElementById("equipment-catalog-container");
    if (!container || !window.EQUIPMENT_DATA) return;

    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";

    // Regroupement par famille technique
    const families = {};
    window.EQUIPMENT_DATA.forEach(eq => {
      const famName = eq.family[lang] || eq.family.fr;
      if (!families[famName]) {
        families[famName] = [];
      }
      families[famName].push(eq);
    });

    const capabilityLabel = lang === "en" ? "Main capability:" : "Capacité principale :";
    const serviceLabel = lang === "en" ? "Associated service:" : "Service associé :";
    const noteLabel = lang === "en" ? "Technical note:" : "Note technique :";
    const qtyLabel = lang === "en" ? "Qty:" : "Qté :";
    const equipLabel = lang === "en" ? "Equipment" : "Équipement";

    container.innerHTML = Object.keys(families).map(famName => {
      const items = families[famName];
      return `
        <section class="family-group" aria-label="${famName}">
          <div class="family-header">
            <h2 class="family-title">${famName}</h2>
            <span class="badge badge-neutral">${items.length} ${lang === "en" ? "items" : "équipements"}</span>
          </div>
          <div class="equipment-catalog-grid">
            ${items.map(item => {
              const name = item.name[lang] || item.name.fr;
              const capability = item.mainCapability[lang] || item.mainCapability.fr;
              const service = item.service[lang] || item.service.fr;
              const notes = item.notes ? (item.notes[lang] || item.notes.fr) : "";

              return `
                <article class="card equipment-catalog-card" id="equipment-${item.id}">
                  <div class="card-media">
                    <img src="${item.image}" alt="${name}" loading="lazy" width="400" height="300" onerror="this.onerror=null; this.src='./images/machines/stamp-making-machine.svg';">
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

  // --- 7. INITIALISATION GLOBALE ---
  function init() {
    initMobileMenu();
    updateFloatingWhatsApp();
    renderFeaturedServices();
    renderFeaturedEquipment();
    renderAllServices();
    renderAllEquipment();

    window.addEventListener("languageChanged", function() {
      updateFloatingWhatsApp();
      renderFeaturedServices();
      renderFeaturedEquipment();
      renderAllServices();
      renderAllEquipment();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
