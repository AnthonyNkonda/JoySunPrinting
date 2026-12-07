/**
 * Logique du Formulaire de Devis — Joysun Printing
 * Adaptation dynamique par catégorie, validation accessible & encodage WhatsApp
 */
(function() {
  "use strict";

  const form = document.getElementById("quote-form");
  if (!form) return;

  const categorySelect = document.getElementById("quote-category");
  const sidesGroup = document.getElementById("group-sides");
  const sidesSelect = document.getElementById("quote-sides");
  const instructionsInput = document.getElementById("quote-instructions");
  const charCounter = document.getElementById("char-counter");
  const alertSummary = document.getElementById("validation-summary");
  const alertList = document.getElementById("validation-list");

  const MAX_INSTRUCTIONS_CHARS = 400;

  // 1. Peuplement du menu déroulant des catégories depuis SERVICES_DATA
  function populateCategories() {
    if (!categorySelect || !window.SERVICES_DATA) return;

    const currentVal = categorySelect.value;
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    const placeholderText = dict && dict.quote_page ? dict.quote_page.selectCategoryPlaceholder : "Sélectionnez une catégorie...";

    categorySelect.innerHTML = `<option value="">-- ${placeholderText} --</option>`;

    window.SERVICES_DATA.forEach(cat => {
      const title = cat.title[lang] || cat.title.fr;
      const opt = document.createElement("option");
      opt.value = cat.id;
      opt.textContent = `Catégorie ${cat.id} — ${title}`;
      categorySelect.appendChild(opt);
    });

    // Rétablir la valeur sélectionnée ou vérifier les paramètres d'URL
    const urlParams = new URLSearchParams(window.location.search);
    const categoryParam = urlParams.get("category");

    if (categoryParam && window.SERVICES_DATA.some(c => c.id.toUpperCase() === categoryParam.toUpperCase())) {
      categorySelect.value = categoryParam.toUpperCase();
    } else if (currentVal) {
      categorySelect.value = currentVal;
    }

    handleCategoryChange();
  }

  // 2. Adaptation dynamique : Masquer Recto/Verso pour la Catégorie I (Tampons)
  function handleCategoryChange() {
    if (!categorySelect || !sidesGroup) return;

    const selectedCategory = categorySelect.value;
    // La catégorie I correspond aux tampons encreurs
    if (selectedCategory === "I") {
      sidesGroup.classList.add("hidden");
      if (sidesSelect) {
        sidesSelect.value = "single"; // Valeur neutre par défaut
      }
    } else {
      sidesGroup.classList.remove("hidden");
    }
  }

  // 3. Compteur de caractères pour les instructions complémentaires
  function handleInstructionsCount() {
    if (!instructionsInput || !charCounter) return;
    const len = instructionsInput.value.length;
    const remaining = MAX_INSTRUCTIONS_CHARS - len;
    charCounter.textContent = `${Math.max(0, remaining)} / ${MAX_INSTRUCTIONS_CHARS}`;
    if (remaining < 0) {
      charCounter.style.color = "var(--color-error)";
    } else {
      charCounter.style.color = "var(--color-text-muted)";
    }
  }

  // 4. Validation accessible
  function validateForm() {
    let isValid = true;
    const errors = [];
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    const qp = dict && dict.quote_page ? dict.quote_page : {};

    // Réinitialisation des états d'erreur
    form.querySelectorAll(".form-input, .form-select, .form-textarea").forEach(input => {
      input.classList.remove("error");
      input.removeAttribute("aria-invalid");
    });
    form.querySelectorAll(".form-error-msg").forEach(msg => {
      msg.classList.remove("visible");
      msg.textContent = "";
    });

    // Nom complet
    const nameInput = document.getElementById("quote-name");
    if (!nameInput.value.trim()) {
      isValid = false;
      nameInput.classList.add("error");
      nameInput.setAttribute("aria-invalid", "true");
      const err = qp.errFullName || "Veuillez renseigner votre nom complet.";
      document.getElementById("error-name").textContent = err;
      document.getElementById("error-name").classList.add("visible");
      errors.push({ field: nameInput, message: err });
    }

    // Téléphone / WhatsApp
    const phoneInput = document.getElementById("quote-phone");
    const cleanPhone = phoneInput.value.replace(/[^0-9+]/g, "");
    if (!cleanPhone || cleanPhone.length < 8) {
      isValid = false;
      phoneInput.classList.add("error");
      phoneInput.setAttribute("aria-invalid", "true");
      const err = qp.errPhone || "Veuillez renseigner un numéro de téléphone / WhatsApp valide.";
      document.getElementById("error-phone").textContent = err;
      document.getElementById("error-phone").classList.add("visible");
      errors.push({ field: phoneInput, message: err });
    }

    // Catégorie
    if (!categorySelect.value) {
      isValid = false;
      categorySelect.classList.add("error");
      categorySelect.setAttribute("aria-invalid", "true");
      const err = qp.errCategory || "Veuillez sélectionner une catégorie de service.";
      document.getElementById("error-category").textContent = err;
      document.getElementById("error-category").classList.add("visible");
      errors.push({ field: categorySelect, message: err });
    }

    // Produit spécifique
    const productInput = document.getElementById("quote-product");
    if (!productInput.value.trim()) {
      isValid = false;
      productInput.classList.add("error");
      productInput.setAttribute("aria-invalid", "true");
      const err = qp.errProduct || "Veuillez préciser le produit ou travail souhaité.";
      document.getElementById("error-product").textContent = err;
      document.getElementById("error-product").classList.add("visible");
      errors.push({ field: productInput, message: err });
    }

    // Quantité
    const qtyInput = document.getElementById("quote-quantity");
    const qtyVal = parseInt(qtyInput.value, 10);
    if (isNaN(qtyVal) || qtyVal < 1) {
      isValid = false;
      qtyInput.classList.add("error");
      qtyInput.setAttribute("aria-invalid", "true");
      const err = qp.errQuantity || "Veuillez indiquer une quantité valide (au moins 1).";
      document.getElementById("error-quantity").textContent = err;
      document.getElementById("error-quantity").classList.add("visible");
      errors.push({ field: qtyInput, message: err });
    }

    // Affichage du récapitulatif d'erreur
    if (!isValid) {
      alertList.innerHTML = "";
      errors.forEach(err => {
        const li = document.createElement("li");
        li.textContent = err.message;
        alertList.appendChild(li);
      });
      alertSummary.classList.add("visible");
      alertSummary.focus();
    } else {
      alertSummary.classList.remove("visible");
    }

    return isValid;
  }

  // 5. Génération du message WhatsApp structuré
  function buildWhatsAppMessage() {
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const name = document.getElementById("quote-name").value.trim();
    const phone = document.getElementById("quote-phone").value.trim();
    const email = document.getElementById("quote-email").value.trim();
    const categoryId = categorySelect.value;
    const product = document.getElementById("quote-product").value.trim();
    const quantity = document.getElementById("quote-quantity").value.trim();
    const dimensions = document.getElementById("quote-dimensions").value.trim();
    const material = document.getElementById("quote-material").value.trim();
    const color = document.getElementById("quote-color").value;
    const sides = categoryId === "I" ? "" : (sidesSelect ? sidesSelect.value : "");
    const finishing = document.getElementById("quote-finishing").value.trim();
    const urgency = document.getElementById("quote-urgency").value;
    const delivery = document.getElementById("quote-delivery").value;
    let instructions = instructionsInput.value.trim();

    // Tronquage si trop long pour l'URL WhatsApp
    if (instructions.length > MAX_INSTRUCTIONS_CHARS) {
      instructions = instructions.substring(0, MAX_INSTRUCTIONS_CHARS) + " [...]";
    }

    // Traduction des options dans le message
    let colorText = color === "quadri" ? (lang === "en" ? "Full Colour (CMYK)" : "Couleur (Quadri)") : (lang === "en" ? "Black and White" : "Noir & Blanc");
    let sidesText = sides === "double" ? (lang === "en" ? "Double-sided" : "Recto-verso") : (lang === "en" ? "Single-sided" : "Recto seul");
    let urgencyText = urgency === "urgent" ? (lang === "en" ? "Urgent turnaround" : "Urgent") : (lang === "en" ? "Standard turnaround" : "Standard");
    let deliveryText = delivery === "shipping" ? (lang === "en" ? "Terms to be agreed" : "Selon modalités à convenir") : (lang === "en" ? "Collection or delivery, terms to be agreed" : "Retrait ou livraison selon modalités à convenir");

    const lines = [];
    if (lang === "en") {
      lines.push("📋 *NEW QUOTE REQUEST — JOYSUN PRINTING*");
      lines.push("──────────────────────────────");
      lines.push(`*Customer:* ${name}`);
      lines.push(`*Phone/WhatsApp:* ${phone}`);
      if (email) lines.push(`*Email:* ${email}`);
      lines.push("──────────────────────────────");
      lines.push(`*Service Category:* Category ${categoryId}`);
      lines.push(`*Product:* ${product}`);
      lines.push(`*Quantity:* ${quantity}`);
      if (dimensions) lines.push(`*Dimensions/Format:* ${dimensions}`);
      if (material) lines.push(`*Material/Substrate:* ${material}`);
      lines.push(`*Colour:* ${colorText}`);
      if (categoryId !== "I") lines.push(`*Sides:* ${sidesText}`);
      if (finishing) lines.push(`*Finishing:* ${finishing}`);
      lines.push("──────────────────────────────");
      lines.push(`*Urgency:* ${urgencyText}`);
      lines.push(`*Collection/Delivery:* ${deliveryText}`);
      if (instructions) lines.push(`*Instructions:* ${instructions}`);
      lines.push("──────────────────────────────");
      lines.push("📎 *Note:* I am attaching my design file (PDF/AI/PSD/PNG/JPG) directly to this message.");
    } else {
      lines.push("📋 *NOUVELLE DEMANDE DE DEVIS — JOYSUN PRINTING*");
      lines.push("──────────────────────────────");
      lines.push(`*Client :* ${name}`);
      lines.push(`*Téléphone/WhatsApp :* ${phone}`);
      if (email) lines.push(`*Email :* ${email}`);
      lines.push("──────────────────────────────");
      lines.push(`*Catégorie de service :* Catégorie ${categoryId}`);
      lines.push(`*Produit :* ${product}`);
      lines.push(`*Quantité :* ${quantity}`);
      if (dimensions) lines.push(`*Dimensions/Format :* ${dimensions}`);
      if (material) lines.push(`*Matière/Support :* ${material}`);
      lines.push(`*Couleur :* ${colorText}`);
      if (categoryId !== "I") lines.push(`*Impression :* ${sidesText}`);
      if (finishing) lines.push(`*Finitions :* ${finishing}`);
      lines.push("──────────────────────────────");
      lines.push(`*Degré d'urgence :* ${urgencyText}`);
      lines.push(`*Mode de mise à disposition :* ${deliveryText}`);
      if (instructions) lines.push(`*Instructions :* ${instructions}`);
      lines.push("──────────────────────────────");
      lines.push("📎 *Note :* Je joins mon fichier graphique (PDF/AI/PSD/PNG/JPG) directement à la suite de ce message.");
    }

    return lines.join("\n");
  }

  // 6. Soumission du formulaire
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (!validateForm()) return;

    const message = buildWhatsAppMessage();
    const encodedMessage = encodeURIComponent(message);

    let waNumber = "";
    if (window.APP_CONFIG && window.APP_CONFIG.whatsappNumber && !window.APP_CONFIG.whatsappNumber.includes("[À RENSEIGNER]")) {
      waNumber = window.APP_CONFIG.whatsappNumber.replace(/[^0-9]/g, "");
    }

    const whatsappUrl = waNumber ? `https://wa.me/${waNumber}?text=${encodedMessage}` : `https://wa.me/?text=${encodedMessage}`;

    // Ouverture directe du lien WhatsApp
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });

  // Écouteurs d'événements
  if (categorySelect) {
    categorySelect.addEventListener("change", handleCategoryChange);
  }

  if (instructionsInput) {
    instructionsInput.addEventListener("input", handleInstructionsCount);
  }

  // Initialisation et écoute de la bascule de langue
  populateCategories();
  handleInstructionsCount();

  window.addEventListener("languageChanged", function() {
    populateCategories();
  });
})();

