// Keep the title accessible in the DOM. Paint an opaque second scene only
// inside the union of the temporary brush and the scroll wipe. Both use one cover-fit image.
export function mountReveal(track, onVisible) {
  const hero = track.firstElementChild,
    figure = hero.querySelector(".landscape");
  const art = hero.querySelector(".hiddenNinja"),
    canvas = hero.querySelector("canvas"),
    ctx = canvas.getContext("2d");
  const dot = hero.querySelector(".brushCursor");
  const touch = matchMedia("(hover:none),(pointer:coarse)"),
    reduced = matchMedia("(prefers-reduced-motion:reduce)");
  let W,
    H,
    coarse,
    ratio,
    dest,
    frame,
    timer,
    visible,
    lastPaint = 0,
    progress = 0;
  const LIFE = 1100;
  let stamps = [],
    last = null,
    autoT = 0,
    previousAuto = null,
    lastMove = performance.now();
  function addStamp(x, y, now) {
    const base = Math.min(
        180,
        Math.max(Math.min(W, hero.clientWidth), 260) * (coarse ? 0.15 : 0.12),
      ),
      lobes = [];
    const n = 3 + Math.floor(Math.random() * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2,
        d = Math.random() * base * 0.45;
      lobes.push({
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d,
        r: base * (0.45 + Math.random() * 0.55),
      });
    }
    stamps.push({ x, y, now, lobes });
    if (stamps.length > 120) stamps.shift();
  }
  function pointerTo(clientX, clientY, now) {
    const bounds = figure.getBoundingClientRect(),
      x = ((clientX - bounds.left) * W) / bounds.width,
      y = ((clientY - bounds.top) * H) / bounds.height;
    if (last) {
      const steps = Math.min(
        40,
        Math.ceil(
          Math.hypot(x - last.x, y - last.y) /
            (Math.max(Math.min(W, hero.clientWidth), 260) * 0.04),
        ),
      );
      for (let i = 1; i < steps; i++)
        addStamp(last.x + ((x - last.x) * i) / steps, last.y + ((y - last.y) * i) / steps, now);
    }
    addStamp(x, y, now);
    last = { x, y };
    lastMove = now;
    previousAuto = null;
  }
  function autoWander(now) {
    if (now - lastMove < 2500) return;
    autoT += 0.016;
    const x = W * 0.5 + Math.sin(autoT * 1.3) * Math.min(W, hero.clientWidth) * 0.28,
      y = H * (0.32 + Math.sin(autoT * 0.9 + 1) * 0.22);
    if (!previousAuto || Math.hypot(x - previousAuto.x, y - previousAuto.y) > W * 0.02) {
      addStamp(x, y, now);
      previousAuto = { x, y };
    }
  }
  function trail(c, now) {
    stamps = stamps.filter((s) => now - s.now < LIFE);
    for (const s of stamps) {
      const scale = Math.min(1, (1 - (now - s.now) / LIFE) / 0.75);
      for (const l of s.lobes) {
        const x = s.x + l.dx * scale,
          y = s.y + l.dy * scale,
          r = l.r * scale ** 0.8;
        c.moveTo(x + r, y);
        c.arc(x, y, r, 0, Math.PI * 2);
      }
    }
  }
  function schedule() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(paint);
  }
  function leave() {
    last = null;
    if (coarse && visible && !document.hidden && progress === 0) schedule();
    hero.classList.remove("painting");
  }
  function point(e) {
    if (!e.isPrimary || reduced.matches || progress === 1) return leave();
    pointerTo(e.clientX, e.clientY, performance.now());
    if (e.pointerType === "mouse") {
      const bounds = hero.getBoundingClientRect();
      dot.style.transform = `translate(${e.clientX - bounds.left}px,${e.clientY - bounds.top}px)`;
      hero.classList.add("painting");
    }
    schedule();
  }
  function paint(now) {
    frame = 0;
    clearTimeout(timer);
    if (!visible || !ctx) return;
    // The idle brush only needs a calm pace. Skipping frames keeps low-end
    // phones smooth while a pointer or scroll is still drawn at full rate.
    const idleBrush = coarse && !reduced.matches && progress === 0 && !last;
    if (idleBrush && now - lastPaint < 40) {
      schedule();
      return;
    }
    lastPaint = now;
    hero.style.setProperty("--progress", progress);
    figure.style.transform = reduced.matches
      ? "translateX(-50%)"
      : `translate(-50%,${-16 * progress}%) scale(${1 + 0.28 * progress})`;
    // A frame can run after the preference changes but before the change event.
    if (!dest) return;
    if (reduced.matches) stamps = [];
    const wander = coarse && !reduced.matches && progress === 0 && !last;
    const idle = now - lastMove - 2500;
    if (wander && idle >= 0) autoWander(now);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (progress === 1) {
      ctx.drawImage(art, ...dest);
      return;
    }
    ctx.beginPath();
    // Move an uneven brush edge upwards. Trace clockwise, like the lobes,
    // so the two paths form a union even where they overlap.
    if (progress) {
      const edge = H * (1 - progress * 1.14);
      ctx.moveTo(0, H);
      for (let i = 0; i <= 96; i++) {
        const x = i / 96;
        const wave =
          0.11 * Math.abs(x - 0.5) +
          0.014 * Math.sin(17 * x) +
          0.007 * Math.sin(87 * x) +
          0.003 * Math.cos(221 * x);
        ctx.lineTo(x * W, edge + wave * H);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
    }
    trail(ctx, now);
    if (stamps.length || progress) {
      ctx.save();
      ctx.clip();
      ctx.drawImage(art, ...dest);
      ctx.restore();
    }
    if (stamps.length || (wander && idle >= 0)) schedule();
    else if (wander) timer = setTimeout(schedule, Math.ceil(-idle) + 1);
  }
  function scroll() {
    const bounds = track.getBoundingClientRect();
    const next = !document.hidden && bounds.bottom > 0 && bounds.top < innerHeight;
    if (visible !== next) {
      visible = next;
      onVisible(visible);
      lastMove = performance.now();
      previousAuto = null;
    }
    if (!visible) {
      leave();
      stamps = [];
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      frame = 0;
      return;
    }
    const fraction = Math.max(0, -bounds.top / Math.max(1, bounds.height - hero.clientHeight));
    progress = reduced.matches ? Number(fraction >= 0.45) : Math.min(1, fraction / 0.85);
    if (progress === 1) {
      stamps = [];
      leave();
    }
    schedule();
  }
  function resize() {
    coarse = touch.matches;
    W = figure.clientWidth;
    H = figure.clientHeight;
    ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1200000 / (W * H)));
    canvas.width = Math.round(W * ratio);
    canvas.height = Math.round(H * ratio);
    if (art.naturalWidth) {
      const fit = Math.max(W / art.naturalWidth, H / art.naturalHeight);
      const width = art.naturalWidth * fit,
        height = art.naturalHeight * fit;
      dest = [(W - width) / 2, H - height, width, height];
    }
    leave();
    stamps = [];
    previousAuto = null;
    scroll();
  }
  const controller = new AbortController();
  const listen = (el, type, fn) =>
    el.addEventListener(type, fn, { passive: true, signal: controller.signal });
  listen(hero, "pointerdown", point);
  listen(hero, "pointermove", point);
  listen(hero, "pointerleave", leave);
  listen(hero, "pointercancel", leave);
  listen(hero, "pointerup", (e) => {
    if (e.pointerType !== "mouse") {
      lastMove = performance.now();
      leave();
    }
  });
  listen(window, "scroll", scroll);
  listen(document, "visibilitychange", scroll);
  listen(art, "load", resize);
  listen(reduced, "change", resize);
  listen(touch, "change", resize);
  const observer = new ResizeObserver(resize);
  observer.observe(hero);
  observer.observe(figure);
  resize();
  return () => {
    controller.abort();
    observer.disconnect();
    cancelAnimationFrame(frame);
    clearTimeout(timer);
  };
}
