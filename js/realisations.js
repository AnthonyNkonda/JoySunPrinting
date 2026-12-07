/**
 * Logique de la page Réalisations — Joysun Printing
 * - Chaîne sinusoïdale & parallaxe pilotées au scroll (rAF + listener passif, zéro layout thrash)
 * - Repli statique obligatoire (reduced-motion, hardwareConcurrency <= 4, deviceMemory <= 2, saveData/2g)
 * - Galerie par lots de 24 + Lightbox native accessible (focus trap, clavier, swipe)
 */
(function() {
  "use strict";

  const data = window.REALISATIONS_DATA || [];
  if (!data.length) return;

  const heroEl = document.getElementById("work-hero");
  const imageWall = document.getElementById("work-image-wall");
  const galleryGrid = document.getElementById("work-gallery-grid");
  const showMoreBtn = document.getElementById("work-show-more");
  const railsRoot = document.getElementById("work-image-rails");
  const storySection = document.getElementById("work-story");
  const storyTrack = document.getElementById("work-story-track");
  const storyProgressBar = document.getElementById("work-story-progress-bar");
  const scrollProgressBar = document.getElementById("work-scroll-progress-bar");
  const cursorEl = document.getElementById("work-cursor");

  const lightbox = document.getElementById("work-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  const BATCH_SIZE = 24;
  let visibleCount = Math.min(BATCH_SIZE, data.length);
  let currentLightboxIndex = -1;
  let lastTriggerEl = null;
  let pinchGesture = false;
  const backgroundRegions = Array.from(document.querySelectorAll("body > header, body > main, body > footer, body > .whatsapp-float"));

  // --- 1. DÉTECTION DU MODE (INTERACTIF VS REPLI STATIQUE OBLIGATOIRE) ---
  function shouldUseStaticFallback() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return true;
    }
    if (typeof navigator.hardwareConcurrency === "number" && navigator.hardwareConcurrency <= 4) {
      return true;
    }
    if (typeof navigator.deviceMemory === "number" && navigator.deviceMemory <= 2) {
      return true;
    }
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn) {
      if (conn.saveData) return true;
      if (conn.effectiveType === "2g" || conn.effectiveType === "slow-2g") return true;
    }
    return false;
  }

  // --- 2. CONSTRUCTION DU HERO (CHAÎNE + VIGNETTES FLOTTANTES OU RUBAN STATIQUE) ---
  let settleTimer = null;
  let storyMetrics = { top: 0, travel: 1, maxX: 0 };
  let visualRaf = false;
  let scrollVelocity = 0;
  let railBoost = 1;
  let targetRailBoost = 1;
  let wallColumns = [];
  let wallFrame = 0;
  let wallLastTime = 0;
  let wallBoost = 1;
  let targetWallBoost = 1;
  let wallPointerX = -1;
  let wallPaused = false;
  let wallVisible = true;
  let railBoostTimer = null;
  const visibleRailItems = new Set();
  let lastScroll = { y: 0, time: 0 };

  function iconMarkup() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4 11 13M18 13v6H5V6h6"/></svg>';
  }

  function buildImageRails() {
    if (!railsRoot) return;
    const rows = [0, 1, 2].map((row) => {
      const start = row * 7;
      const rowItems = Array.from({ length: 8 }, (_, i) => data[(start + i) % data.length]);
      const nodes = rowItems.map((item) => `<span class="work-rail-item"><img src="${item.thumb}" alt="" width="${item.width}" height="${item.height}" loading="lazy" decoding="async"></span>`).join("");
      return `<div class="work-rail-row" data-direction="${row % 2 ? "reverse" : "forward"}"><div class="work-rail-track">${nodes}${nodes}</div></div>`;
    }).join("");
    railsRoot.innerHTML = rows;
  }

  function buildStoryTrack() {
    if (!storyTrack || !storySection) return;
    const storyItems = data.slice(0, Math.min(6, data.length));
    storyTrack.innerHTML = storyItems.map((item, index) => `
      <figure class="work-story-card">
        <img src="${item.medium || item.thumb}" alt="" width="${item.width}" height="${item.height}" loading="lazy" decoding="async">
        <span class="work-story-number" aria-hidden="true">${String(index + 1).padStart(2, "0")}</span>
      </figure>`).join("");
    storySection.style.setProperty("--story-count", storyItems.length);
  }

  function measureStory() {
    if (!storySection || !storyTrack) return;
    const rect = storySection.getBoundingClientRect();
    storyMetrics.top = window.scrollY + rect.top;
    const sticky = storySection.querySelector(".work-story-sticky");
    const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight;
    storyMetrics.travel = Math.max(1, storySection.offsetHeight - stickyHeight);
    storyMetrics.maxX = Math.max(0, storyTrack.scrollWidth - window.innerWidth);
  }

  function queueVisualUpdate() {
    if (visualRaf) return;
    visualRaf = true;
    window.requestAnimationFrame(() => {
      visualRaf = false;
      const y = window.scrollY;
      const total = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const storyProgress = storySection && !storySection.classList.contains("is-static")
        ? Math.max(0, Math.min(1, (y - storyMetrics.top) / storyMetrics.travel)) : null;
      const railReadings = railsRoot && !railsRoot.classList.contains("is-static") && railsRoot.classList.contains("is-playing")
        ? Array.from(visibleRailItems, (el) => ({ el, rect: el.getBoundingClientRect() })) : [];
      if (scrollProgressBar) scrollProgressBar.style.transform = `scaleX(${Math.max(0, Math.min(1, y / total))})`;
      if (storyProgress !== null) {
        storyTrack.style.transform = `translate3d(${-storyMetrics.maxX * storyProgress}px,0,0)`;
        if (storyProgressBar) storyProgressBar.style.transform = `scaleX(${storyProgress})`;
      }
      if (railsRoot && !railsRoot.classList.contains("is-static")) {
        railBoost += (targetRailBoost - railBoost) * .11;
        railsRoot.style.setProperty("--rail-boost", railBoost.toFixed(2));
        if (Math.abs(targetRailBoost - railBoost) > .015) queueVisualUpdate();
        if (railsRoot.classList.contains("is-playing")) {
          const center = window.innerWidth / 2;
          const centerSorted = railReadings.map(({ el, rect }) => ({
            el, distance: Math.abs(rect.left + rect.width / 2 - center)
          })).sort((a, b) => a.distance - b.distance);
          centerSorted.slice(0, 12).forEach(({ el, distance }) => {
            const strength = Math.max(0, 1 - distance / (window.innerWidth * .56));
            el.style.transform = `scale(${(1 + strength * .12).toFixed(3)})`;
          });
        }
      }
    });
  }

  function initScrollEffects(staticMode) {
    const now = performance.now();
    lastScroll = { y: window.scrollY, time: now };
    const handler = () => {
      const time = performance.now();
      const dy = window.scrollY - lastScroll.y;
      const dt = Math.max(1, time - lastScroll.time);
      scrollVelocity = (dy / dt) * 1000;
      lastScroll = { y: window.scrollY, time };
      queueVisualUpdate();
      if (!staticMode) {
        setWillChange(true);
        if (settleTimer) clearTimeout(settleTimer);
        settleTimer = setTimeout(() => setWillChange(false), 180);
      }
      if (!staticMode) {
        targetRailBoost = Math.min(1.8, 1 + Math.abs(scrollVelocity) / 1100);
        targetWallBoost = Math.min(2.1, 1 + Math.abs(scrollVelocity) / 1500);
        if (railBoostTimer) clearTimeout(railBoostTimer);
        railBoostTimer = setTimeout(() => { targetRailBoost = 1; targetWallBoost = 1; queueVisualUpdate(); }, 140);
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", () => { measureStory(); queueVisualUpdate(); }, { passive: true });
    if (!staticMode && "IntersectionObserver" in window && railsRoot) {
      const observer = new IntersectionObserver(([entry]) => {
        railsRoot.classList.toggle("is-playing", entry.isIntersecting);
      }, { threshold: 0.05 });
      observer.observe(railsRoot);
      const itemObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleRailItems.add(entry.target);
          else { visibleRailItems.delete(entry.target); entry.target.style.transform = ""; }
        });
        queueVisualUpdate();
      }, { rootMargin: "0px 30%", threshold: 0 });
      railsRoot.querySelectorAll(".work-rail-item").forEach((item) => itemObserver.observe(item));
    }
    if (staticMode) {
      railsRoot?.classList.add("is-static");
      storySection?.classList.add("is-static");
    }
    if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches && cursorEl) {
      document.addEventListener("pointermove", (event) => {
        cursorEl.style.transform = "translate3d(" + event.clientX + "px," + event.clientY + "px,0)";
      }, { passive: true });
      galleryGrid?.addEventListener("pointerover", (event) => {
        if (event.target.closest(".work-gallery-item")) cursorEl.classList.add("is-visible");
      });
      galleryGrid?.addEventListener("pointerout", (event) => {
        if (!event.relatedTarget?.closest?.(".work-gallery-item")) cursorEl.classList.remove("is-visible");
      });
    }
    measureStory();
    queueVisualUpdate();
  }

  function setWillChange(active) {
    if (storyTrack && !storySection?.classList.contains("is-static")) {
      storyTrack.style.willChange = active ? "transform" : "auto";
    }
  }

  function initHero() {
    if (!heroEl) return;
    if (shouldUseStaticFallback()) {
      heroEl.classList.add("is-static");
      return;
    }

    heroEl.classList.add("is-interactive");
    wallColumns = Array.from(imageWall?.querySelectorAll(".work-wall-column") || []).map((column, index) => {
      const track = column.querySelector(".work-wall-track");
      if (!track) return null;
      Array.from(track.children).forEach((image) => track.appendChild(image.cloneNode(true)));
      return { column, track, index, distance: track.scrollHeight / 2, offset: 0, speed: 19 + (index % 3) * 5, direction: index % 2 ? -1 : 1 };
    }).filter(Boolean);

    const animateWall = (time) => {
      wallFrame = 0;
      if (!wallVisible || wallPaused || document.hidden || !wallColumns.length) return;
      const dt = wallLastTime ? Math.min(.05, (time - wallLastTime) / 1000) : 0;
      wallLastTime = time;
      wallBoost += (targetWallBoost - wallBoost) * Math.min(1, dt * 3.5);
      const wallReadings = wallColumns.map((item) => ({ item, rect: item.column.getBoundingClientRect() }));
      wallReadings.forEach(({ item, rect }) => {
        const pointerOver = wallPointerX >= rect.left && wallPointerX <= rect.right;
        const pointerSlowdown = pointerOver ? .42 : 1;
        item.offset = (item.offset + item.direction * item.speed * wallBoost * pointerSlowdown * dt + item.distance) % item.distance;
        item.track.style.transform = `translate3d(0,${-item.offset.toFixed(1)}px,0)`;
        const distanceFromCenter = Math.abs((rect.left + rect.width / 2) - window.innerWidth / 2);
        const parallax = Math.max(-10, Math.min(10, (window.innerWidth / 2 - (rect.left + rect.width / 2)) * .018));
        item.column.style.transform = `translate3d(${parallax.toFixed(1)}px,0,0) scale(${distanceFromCenter < 110 ? 1.025 : 1})`;
      });
      wallFrame = window.requestAnimationFrame(animateWall);
    };
    const startWall = () => {
      if (!wallFrame && wallVisible && !wallPaused && !document.hidden) {
        wallLastTime = 0;
        wallFrame = window.requestAnimationFrame(animateWall);
      }
    };

    if ("IntersectionObserver" in window) {
      const wallObserver = new IntersectionObserver(([entry]) => {
        wallVisible = entry.isIntersecting;
        if (wallVisible) startWall();
        else if (wallFrame) { window.cancelAnimationFrame(wallFrame); wallFrame = 0; }
      }, { threshold: 0.01 });
      wallObserver.observe(heroEl);
    }
    imageWall?.addEventListener("pointermove", (event) => { wallPointerX = event.clientX; }, { passive: true });
    imageWall?.addEventListener("pointerleave", () => { wallPointerX = -1; }, { passive: true });
    heroEl.addEventListener("focusin", () => { wallPaused = true; if (wallFrame) { window.cancelAnimationFrame(wallFrame); wallFrame = 0; } });
    heroEl.addEventListener("focusout", () => { wallPaused = false; startWall(); });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && wallFrame) { window.cancelAnimationFrame(wallFrame); wallFrame = 0; }
      else startWall();
    });
    startWall();
  }

  // --- 3. GALERIE COMPLÈTE (LOT DE 24 + VOIR PLUS) ---
  function getLabels() {
    const lang = window.I18N ? window.I18N.getCurrentLanguage() : "fr";
    const dict = lang === "en" ? window.I18N_EN : window.I18N_FR;
    return (dict && dict.work_page) ? dict.work_page : {
      altPrefix: "",
      openAria: "",
      showMore: ""
    };
  }

  function renderGallery() {
    if (!galleryGrid) return;
    const labels = getLabels();
    const slice = data.slice(0, visibleCount);

    galleryGrid.innerHTML = slice.map((item, idx) => {
      const altText = labels.altDescriptions && labels.altDescriptions[item.id]
        ? labels.altDescriptions[item.id]
        : `${labels.altPrefix}${item.id}`;
      const ariaText = `${labels.openAria}${item.id}`;
      const ratio = item.width / Math.max(1, item.height);
      const shape = ratio > 1.2 ? "is-wide" : ratio < .82 ? "is-tall" : "is-square";
      return `
        <button type="button" class="work-gallery-item reveal ${shape}" style="--reveal-delay:${Math.min((idx % 6) * 45, 220)}ms" data-index="${idx}" aria-label="${ariaText}">
          <img src="${item.thumb}" alt="${altText}" width="${item.width}" height="${item.height}" loading="${idx < 4 ? "eager" : "lazy"}" decoding="async">
          <span class="work-gallery-expand" aria-hidden="true">${iconMarkup()}</span>
        </button>
      `;
    }).join("");

    if (showMoreBtn) {
      if (visibleCount >= data.length) {
        showMoreBtn.style.display = "none";
      } else {
        showMoreBtn.style.display = "inline-flex";
        showMoreBtn.textContent = labels.showMore;
      }
    }

    // Relancer l'observateur pour les nouveaux éléments
    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = galleryGrid.querySelectorAll(".reveal");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(el => el.classList.add("is-visible"));
    } else {
      const obs = new IntersectionObserver((entries, o) => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            o.unobserve(e.target);
          }
        });
      }, { threshold: 0.05 });
      items.forEach(el => obs.observe(el));
    }
  }

  // --- 4. LIGHTBOX ACCESSIBLE (FOCUS TRAP, CLAVIER, SWIPE) ---
  function updateLightboxView() {
    if (currentLightboxIndex < 0 || currentLightboxIndex >= data.length) return;
    const item = data[currentLightboxIndex];
    const labels = getLabels();

    lbImg.src = item.medium || item.original;
    lbImg.alt = labels.altDescriptions && labels.altDescriptions[item.id]
      ? labels.altDescriptions[item.id]
      : `${labels.altPrefix}${item.id}`;
    lbImg.style.aspectRatio = `${item.width} / ${item.height}`;
    lbCounter.textContent = "";
    const nextItem = data[(currentLightboxIndex + 1) % data.length];
    const preload = new Image();
    preload.src = nextItem.medium || nextItem.original;
  }

  function openLightbox(index, triggerEl) {
    if (!lightbox) return;
    currentLightboxIndex = index;
    lastTriggerEl = triggerEl || document.activeElement;
    updateLightboxView();

    if (triggerEl && lbImg && typeof triggerEl.getBoundingClientRect === "function") {
      const from = triggerEl.getBoundingClientRect();
      requestAnimationFrame(() => {
        const to = lbImg.getBoundingClientRect();
        lightbox.style.setProperty("--lb-dx", `${from.left + from.width / 2 - (to.left + to.width / 2)}px`);
        lightbox.style.setProperty("--lb-dy", `${from.top + from.height / 2 - (to.top + to.height / 2)}px`);
        lightbox.style.setProperty("--lb-scale", String(Math.min(from.width / Math.max(to.width, 1), from.height / Math.max(to.height, 1))));
        lightbox.classList.add("from-thumbnail");
        setTimeout(() => lightbox.classList.remove("from-thumbnail"), 360);
      });
    }

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    lightbox.removeAttribute("inert");
    backgroundRegions.forEach((region) => region.setAttribute("inert", ""));
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightbox.setAttribute("inert", "");
    backgroundRegions.forEach((region) => region.removeAttribute("inert"));
    document.body.style.overflow = "";
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
    currentLightboxIndex = -1;
  }

  function showPrev() {
    currentLightboxIndex = (currentLightboxIndex - 1 + data.length) % data.length;
    updateLightboxView();
  }

  function showNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % data.length;
    updateLightboxView();
  }

  function initLightbox() {
    if (!lightbox || !galleryGrid) return;

    galleryGrid.addEventListener("click", function(e) {
      const btn = e.target.closest(".work-gallery-item");
      if (!btn) return;
      const idx = parseInt(btn.getAttribute("data-index"), 10);
      if (!isNaN(idx)) {
        openLightbox(idx, btn);
      }
    });

    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", showPrev);
    if (lbNext) lbNext.addEventListener("click", showNext);

    // Fermeture au clic sur le fond
    lightbox.addEventListener("click", function(e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Clavier : Échap, Flèches, et piégeage du Tab
    document.addEventListener("keydown", function(e) {
      if (!lightbox.classList.contains("open")) return;

      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      } else if (e.key === "Tab") {
        const focusables = [lbClose, lbPrev, lbNext].filter(Boolean);
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && (document.activeElement === first || !lightbox.contains(document.activeElement))) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (document.activeElement === last || !lightbox.contains(document.activeElement))) {
          e.preventDefault();
          first.focus();
        }
      }
    });

    // Swipe tactile dans la lightbox
    let touchStartX = 0;
    const activePointers = new Map();
    let pinchStartDistance = 0;
    let pinchScale = 1;
    function distance(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
    lightbox.addEventListener("pointerdown", function(e) {
      touchStartX = e.clientX;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 2) {
        pinchGesture = true;
        const points = Array.from(activePointers.values());
        pinchStartDistance = distance(points[0], points[1]);
      }
    }, { passive: true });
    lightbox.addEventListener("pointermove", function(e) {
      if (!activePointers.has(e.pointerId)) return;
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (activePointers.size === 2 && pinchStartDistance > 0 && lbImg) {
        const points = Array.from(activePointers.values());
        pinchScale = Math.max(1, Math.min(3, distance(points[0], points[1]) / pinchStartDistance));
        lbImg.style.transform = `scale(${pinchScale})`;
      }
    }, { passive: true });
    lightbox.addEventListener("pointerup", function(e) {
      const dx = e.clientX - touchStartX;
      if (!pinchGesture && activePointers.size === 1 && Math.abs(dx) > 48) {
        if (dx > 0) showPrev();
        else showNext();
      }
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) {
        pinchGesture = false;
        pinchStartDistance = 0;
        pinchScale = 1;
        if (lbImg) lbImg.style.transform = "";
      }
    }, { passive: true });
    lightbox.addEventListener("pointercancel", (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size === 0) { pinchGesture = false; pinchStartDistance = 0; pinchScale = 1; if (lbImg) lbImg.style.transform = ""; }
    }, { passive: true });
    lightbox.addEventListener("transitionend", () => { pinchScale = 1; if (lbImg) lbImg.style.transform = ""; });

    galleryGrid.addEventListener("pointermove", function(e) {
      const card = e.target.closest(".work-gallery-item");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--pointer-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--pointer-y", `${e.clientY - rect.top}px`);
      card.querySelector("img")?.style.setProperty("will-change", "transform");
    }, { passive: true });
    galleryGrid.addEventListener("pointerout", function(e) {
      const card = e.target.closest(".work-gallery-item");
      if (card && !card.contains(e.relatedTarget)) card.querySelector("img")?.style.removeProperty("will-change");
    }, { passive: true });

    const magneticActions = document.querySelector(".work-cta-actions");
    if (magneticActions && window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      magneticActions.addEventListener("pointermove", (e) => {
        const button = e.target.closest(".btn");
        if (!button) return;
        const rect = button.getBoundingClientRect();
        button.style.setProperty("--mag-x", `${((e.clientX - rect.left) / rect.width - .5) * 5}px`);
        button.style.setProperty("--mag-y", `${((e.clientY - rect.top) / rect.height - .5) * 5}px`);
      }, { passive: true });
      magneticActions.addEventListener("pointerleave", () => {
        magneticActions.querySelectorAll(".btn").forEach((button) => {
          button.style.removeProperty("--mag-x");
          button.style.removeProperty("--mag-y");
        });
      });
    }
  }

  // --- 5. INITIALISATION ---
  function init() {
    buildImageRails();
    buildStoryTrack();
    const staticMode = shouldUseStaticFallback();
    initHero();
    renderGallery();
    initLightbox();
    initScrollEffects(staticMode);

    if (showMoreBtn) {
      showMoreBtn.addEventListener("click", function() {
        visibleCount = Math.min(data.length, visibleCount + BATCH_SIZE);
        renderGallery();
      });
    }

    window.addEventListener("languageChanged", function() {
      renderGallery();
      if (lightbox && lightbox.classList.contains("open")) {
        updateLightboxView();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

