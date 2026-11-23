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

    // Détection via le navigateur
    if (navigator && navigator.language) {
      const browserLang = navigator.language.toLowerCase();
      if (browserLang.startsWith("en")) {
        return "en";
      }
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

    // Mise à jour des boutons du sélecteur de langue
    const langBtns = document.querySelectorAll(".lang-btn");
    langBtns.forEach(btn => {
      const btnLang = btn.getAttribute("data-lang");
      const isActive = btnLang === currentLang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", isActive ? "true" : "false");
    });

    // Événement pour rafraîchir les sections de données dynamiques (cartes de services, équipements)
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

    // Attachement des écouteurs sur les boutons de changement de langue
    document.addEventListener("click", function(e) {
      const langBtn = e.target.closest(".lang-btn");
      if (langBtn) {
        const lang = langBtn.getAttribute("data-lang");
        if (lang) {
          setLanguage(lang);
        }
      }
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

