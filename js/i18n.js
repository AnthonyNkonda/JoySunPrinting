/**
 * Moteur bilingue (FR / EN) pour Joysun Printing
 * Zéro dépendance, compatible file://
 */
(function() {
  const STORAGE_KEY = "joysun_lang";
  let currentLang = "fr";

  // Récupération sécurisée depuis localStorage
  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "en") {
        return saved;
      }
    } catch (e) {
      // Ignorer les erreurs de quota ou de contexte sandboxé
    }

    return "fr";
  }

  // Sauvegarde sécurisée
  function persistLanguage(lang) {
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      // Ignorer
    }
  }

  // Dictionnaire actif
  function getDict() {
    if (currentLang === "en" && window.I18N_EN) {
      return window.I18N_EN;
    }
    return window.I18N_FR || {};
  }

  // Récupération d'une valeur imbriquée (ex: "nav.home")
  function t(path, fallback = "") {
    const dict = getDict();
    const parts = path.split(".");
    let current = dict;
    for (let part of parts) {
      if (current && typeof current === "object" && part in current) {
        current = current[part];
      } else {
        return fallback || path;
      }
    }
    return typeof current === "string" ? current : fallback || path;
  }

  // Mise à jour de l'ensemble du DOM
  function updateDOM() {
    // Balise html lang
    document.documentElement.lang = currentLang;

    // Éléments data-i18n
    const elements = document.querySelectorAll("[data-i18n]");
    elements.forEach(el => {
      const key = el.getAttribute("data-i18n");
      const translation = t(key);
      if (translation) {
        el.textContent = translation;
      }
    });

    document.querySelectorAll("[data-i18n-short]").forEach(el => {
      const translation = t(el.getAttribute("data-i18n-short"));
      if (translation) el.style.setProperty("--i18n-short-label", JSON.stringify(translation));
    });

    document.querySelectorAll("[data-i18n-meta]").forEach(el => {
      const translation = t(el.getAttribute("data-i18n-meta"));
      if (translation) el.setAttribute("content", translation);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(el => {
      const translation = t(el.getAttribute("data-i18n-alt"));
      if (translation) el.setAttribute("alt", translation);
    });

    // Éléments data-i18n-placeholder
    const placeholders = document.querySelectorAll("[data-i18n-placeholder]");
    placeholders.forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translation = t(key);
      if (translation) {
        el.setAttribute("placeholder", translation);
      }
    });

    // Éléments data-i18n-aria-label
    const ariaLabels = document.querySelectorAll("[data-i18n-aria-label]");
    ariaLabels.forEach(el => {
      const key = el.getAttribute("data-i18n-aria-label");
      const translation = t(key);
      if (translation) {
        el.setAttribute("aria-label", translation);
      }
    });

    // Éléments data-i18n-title
    const titles = document.querySelectorAll("[data-i18n-title]");
    titles.forEach(el => {
      const key = el.getAttribute("data-i18n-title");
      const translation = t(key);
      if (translation) {
        el.setAttribute("title", translation);
      }
    });

    // Mettre à jour l'état du sélecteur après chaque changement de langue.
    document.querySelectorAll(".lang-btn").forEach(btn => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang: currentLang } }));
  }

  // Définition de la langue
  function setLanguage(lang) {
    if (lang !== "fr" && lang !== "en") return;
    currentLang = lang;
    persistLanguage(lang);
    updateDOM();
  }

  // Initialisation au chargement
  function init() {
    currentLang = getSavedLanguage();
    updateDOM();

    document.addEventListener("click", function(event) {
      const button = event.target.closest(".lang-btn");
      if (!button) return;
      const lang = button.getAttribute("data-lang");
      if (lang === "fr" || lang === "en") setLanguage(lang);
    });

  }

  // Exposition globale
  window.I18N = {
    init,
    setLanguage,
    getCurrentLanguage: () => currentLang,
    t
  };

  // Auto-démarrage si le DOM est déjà prêt
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

