(() => {
  "use strict";

  const body = document.body;
  if (!body.hasAttribute("data-dot-grid")) return;

  const config = window.APP_CONFIG && window.APP_CONFIG.dotGrid;
  if (!config || typeof config.enabled !== "boolean") {
    console.error("Dot grid disabled: config.dotGrid.enabled must be a boolean.");
    body.classList.add("dot-grid-disabled");
    return;
  }
  if (!config.enabled) {
    body.classList.add("dot-grid-disabled");
    return;
  }

  const settings = { spacing: 28, radius: 1.4, maxPoints: 3000, influence: 140, push: 26, mass: 1, stiffness: 140, damping: 14, rest: 0.05, maxStep: 1 / 30 };
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const coarsePointer = matchMedia("(pointer: coarse)");
  const forcedColors = matchMedia("(forced-colors: active)");
  const connection = navigator.connection;
  const lowPower = navigator.hardwareConcurrency <= 4 || navigator.deviceMemory <= 2 || Boolean(connection && connection.saveData);
  let canvas, context, points = [], active = new Set(), restPath;
  let width = 0, height = 0, spacing = settings.spacing, columns = 0, rows = 0, startX = 0, startY = 0;
  let cursorX = 0, cursorY = 0, cursorPresent = false, frameId = 0, resizeTimer = 0, lastTime = 0;
  let dotColor, activeColor;

  function schedule() {
    if (!frameId && !document.hidden) {
      if (!lastTime) lastTime = performance.now();
      frameId = requestAnimationFrame(frame);
    }
  }

  function nearPoint(x, y) {
    const col = Math.max(0, Math.min(columns - 1, Math.round((x - startX) / spacing)));
    const row = Math.max(0, Math.min(rows - 1, Math.round((y - startY) / spacing)));
    const dx = startX + col * spacing - x;
    const dy = startY + row * spacing - y;
    return dx * dx + dy * dy < settings.influence * settings.influence;
  }

  function visitNearby() {
    const range = settings.influence;
    const minCol = Math.max(0, Math.floor((cursorX - range - startX) / spacing));
    const maxCol = Math.min(columns - 1, Math.ceil((cursorX + range - startX) / spacing));
    const minRow = Math.max(0, Math.floor((cursorY - range - startY) / spacing));
    const maxRow = Math.min(rows - 1, Math.ceil((cursorY + range - startY) / spacing));
    const limit = range * range;
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        const index = row * columns + col;
        const point = points[index];
        const dx = point.x0 - cursorX;
        const dy = point.y0 - cursorY;
        if (dx * dx + dy * dy < limit) active.add(index);
      }
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.globalAlpha = 1;
    context.globalCompositeOperation = "source-over";
    context.fillStyle = dotColor;
    context.fill(restPath);
    if (!active.size) return;

    context.globalCompositeOperation = "destination-out";
    context.beginPath();
    active.forEach(index => {
      const point = points[index];
      context.moveTo(point.x0 + settings.radius, point.y0);
      context.arc(point.x0, point.y0, settings.radius, 0, Math.PI * 2);
    });
    context.fill();

    context.globalCompositeOperation = "source-over";
    context.fillStyle = activeColor;
    active.forEach(index => {
      const point = points[index];
      const distance = Math.hypot(point.dx, point.dy);
      if (distance > 0) {
        context.globalAlpha = Math.min(1, distance / settings.push);
        context.beginPath();
        context.arc(point.x0 + point.dx, point.y0 + point.dy, settings.radius, 0, Math.PI * 2);
        context.fill();
      }
    });
    context.globalAlpha = 1;
  }

  function frame(time) {
    frameId = 0;
    if (document.hidden) return;
    const dt = Math.min(Math.max(0, (time - lastTime) / 1000), settings.maxStep);
    lastTime = time;
    if (cursorPresent) visitNearby();

    let moving = false;
    active.forEach(index => {
      const point = points[index];
      let forceX = 0;
      let forceY = 0;
      if (cursorPresent) {
        const dx = point.x0 + point.dx - cursorX;
        const dy = point.y0 + point.dy - cursorY;
        const distance = Math.hypot(dx, dy);
        if (distance < settings.influence) {
          const falloff = 1 - distance / settings.influence;
          const force = settings.push * settings.stiffness * falloff * falloff;
          const angle = distance ? 0 : index * 2.399963229728653;
          forceX = force * (distance ? dx / distance : Math.cos(angle));
          forceY = force * (distance ? dy / distance : Math.sin(angle));
        }
      }
      if (dt) {
        point.vx += ((-settings.stiffness * point.dx - settings.damping * point.vx + forceX) / settings.mass) * dt;
        point.vy += ((-settings.stiffness * point.dy - settings.damping * point.vy + forceY) / settings.mass) * dt;
        point.dx += point.vx * dt;
        point.dy += point.vy * dt;
      }
      if (Math.hypot(point.dx, point.dy) < settings.rest && Math.hypot(point.vx, point.vy) < settings.rest) {
        point.dx = point.dy = point.vx = point.vy = 0;
        active.delete(index);
      } else if (Math.hypot(point.vx, point.vy) >= settings.rest) {
        moving = true;
      }
    });
    draw();
    if (active.size && (!cursorPresent || moving)) schedule();
    else lastTime = 0;
  }

  function rebuild() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    spacing = Math.max(settings.spacing, Math.sqrt(width * height / settings.maxPoints));
    const sizeGrid = () => {
      columns = Math.max(1, Math.ceil((width - spacing / 2) / spacing));
      rows = Math.max(1, Math.ceil((height - spacing / 2) / spacing));
    };
    sizeGrid();
    while (columns * rows > settings.maxPoints) {
      spacing *= Math.sqrt(columns * rows / settings.maxPoints);
      sizeGrid();
    }
    startX = startY = spacing / 2;
    points = [];
    active.clear();
    restPath = new Path2D();
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < columns; col++) {
        const x0 = startX + col * spacing;
        const y0 = startY + row * spacing;
        points.push({ x0, y0, dx: 0, dy: 0, vx: 0, vy: 0 });
        restPath.moveTo(x0 + settings.radius, y0);
        restPath.arc(x0, y0, settings.radius, 0, Math.PI * 2);
      }
    }
    lastTime = 0;
    draw();
  }

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    cursorX = event.clientX;
    cursorY = event.clientY;
    cursorPresent = true;
    if (nearPoint(cursorX, cursorY) || active.size) schedule();
  }

  function leave() {
    cursorPresent = false;
    if (active.size) schedule();
  }

  function resize() {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      cursorPresent = false;
      rebuild();
    }, 150);
  }

  function visibilityChange() {
    if (document.hidden) {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      cursorPresent = false;
      lastTime = 0;
    } else if (active.size) schedule();
  }

  function stop() {
    if (frameId) cancelAnimationFrame(frameId);
    frameId = 0;
    window.clearTimeout(resizeTimer);
    resizeTimer = 0;
    if (canvas) canvas.remove();
    canvas = context = restPath = null;
    points = [];
    active.clear();
    cursorPresent = false;
    lastTime = 0;
    body.classList.remove("dot-grid-interactive");
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", leave);
    window.removeEventListener("blur", leave);
    window.removeEventListener("resize", resize);
    window.removeEventListener("orientationchange", resize);
    document.removeEventListener("mouseout", onMouseOut);
    document.removeEventListener("visibilitychange", visibilityChange);
  }

  function onMouseOut(event) {
    if (!event.relatedTarget) leave();
  }

  function start() {
    if (canvas) return;
    const style = getComputedStyle(body);
    dotColor = style.getPropertyValue("--dot-grid-color").trim();
    activeColor = style.getPropertyValue("--dot-grid-active").trim();
    if (!dotColor || !activeColor || !CSS.supports("color", dotColor) || !CSS.supports("color", activeColor) || typeof Path2D === "undefined") {
      console.error("Dot grid disabled: browser color or Path2D support is unavailable.");
      return;
    }

    canvas = document.createElement("canvas");
    canvas.className = "dot-grid";
    canvas.setAttribute("aria-hidden", "true");
    canvas.tabIndex = -1;
    context = canvas.getContext("2d");
    if (!context) {
      console.error("Dot grid disabled: a 2D canvas context is unavailable.");
      canvas = null;
      return;
    }
    body.classList.add("dot-grid-interactive");
    body.appendChild(canvas);
    rebuild();
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("orientationchange", resize, { passive: true });
    document.addEventListener("mouseout", onMouseOut);
    document.addEventListener("visibilitychange", visibilityChange);
  }

  function syncMode() {
    if (forcedColors.matches) {
      stop();
      body.classList.add("dot-grid-disabled");
    } else {
      body.classList.remove("dot-grid-disabled");
      if (reducedMotion.matches || coarsePointer.matches || lowPower) stop();
      else start();
    }
  }

  reducedMotion.addEventListener("change", syncMode);
  coarsePointer.addEventListener("change", syncMode);
  forcedColors.addEventListener("change", syncMode);
  syncMode();
})();
