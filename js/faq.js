(function () {
  "use strict";

  function normalize(value) {
    return (value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function updateFAQJsonLD() {
    const script = document.getElementById("faq-jsonld");
    if (!script) return;
    const entities = Array.from(document.querySelectorAll(".faq-item")).map(item => {
      const question = item.querySelector(".faq-question span");
      const answer = item.querySelector(".faq-answer");
      return {
        "@type": "Question",
        "name": question ? question.textContent.trim() : "",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": answer ? answer.textContent.replace(/\s+/g, " ").trim() : ""
        }
      };
    });
    script.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": entities
    }, null, 2);
  }

  function hydrateFAQConfig() {
    const config = window.APP_CONFIG;
    if (!config || !Array.isArray(config.openingHours)) return;
    const language = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const hours = config.openingHours.find(item => !item.closed);
    if (!hours) return;
    document.querySelectorAll("[data-config-opening-hours]").forEach(element => {
      element.textContent = hours[language] || hours.fr || "";
    });
  }

  function updateFAQMetadata() {
    const language = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const dictionary = language === "en" ? window.I18N_EN : window.I18N_FR;
    if (!dictionary || !dictionary.meta) return;
    document.querySelectorAll("[data-i18n-meta]").forEach(element => {
      const key = element.dataset.i18nMeta.split(".").slice(1).join(".");
      const value = dictionary.meta[key];
      if (value) element.setAttribute("content", value);
    });
  }

  function initFAQ() {
    const list = document.getElementById("faq-list");
    const search = document.getElementById("faq-search");
    const filters = Array.from(document.querySelectorAll(".faq-filter"));
    const noResults = document.querySelector(".faq-no-results");
    if (!list) return;

    let activeFilter = "all";

    function applyFilters() {
      const query = normalize(search ? search.value : "");
      let visibleCount = 0;

      list.querySelectorAll(".faq-item").forEach(item => {
        const categoryMatch = activeFilter === "all" || item.dataset.category === activeFilter;
        const textMatch = !query || normalize(item.textContent).includes(query);
        const visible = categoryMatch && textMatch;

        if (visible) {
          item.hidden = false;
          item.classList.remove("faq-item-hidden");
          item.classList.add("faq-item-visible");
          visibleCount += 1;
        } else {
          item.classList.remove("faq-item-visible");
          item.classList.add("faq-item-hidden");
          window.setTimeout(() => {
            if (item.classList.contains("faq-item-hidden")) item.hidden = true;
          }, 200);
        }
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
    }

    filters.forEach(button => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter || "all";
        filters.forEach(filter => {
          const active = filter === button;
          filter.classList.toggle("active", active);
          filter.setAttribute("aria-pressed", active ? "true" : "false");
        });
        applyFilters();
      });
    });

    if (search) search.addEventListener("input", applyFilters);

    list.querySelectorAll(".faq-item").forEach(item => {
      item.addEventListener("toggle", () => updateFAQJsonLD());
    });

    window.addEventListener("languageChanged", () => {
      hydrateFAQConfig();
      updateFAQMetadata();
      window.requestAnimationFrame(updateFAQJsonLD);
      applyFilters();
    });

    hydrateFAQConfig();
    updateFAQMetadata();
    updateFAQJsonLD();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initFAQ);
  } else {
    initFAQ();
  }
})();
