// Keep the title accessible in the DOM. Paint an opaque second scene only
// inside the union of the temporary brush and the expanding scroll aperture.
export function mountReveal(track, onOpen) {
  const hero = track.firstElementChild,
    figure = hero.querySelector(".landscape");
  const art = hero.querySelector(".hiddenNinja"),
    hover = hero.querySelector(".hoverScene"),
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
    visible,
    progress = 0;
  const LIFE = 1100;
  let stamps = [],
    last = null;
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
    const held = y > 0 && y < H && x > 0.21 * W && x < 0.79 * W;
    hero.classList.toggle("hoveredScene", held);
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

    hero.classList.remove("painting", "hoveredScene");
  }
  function point(e) {
    if (!e.isPrimary || e.target.closest("a,button") || reduced.matches || progress === 1)
      return leave();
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

    if (!visible || !dest || !ctx) return;
    hero.style.setProperty("--progress", progress);
    figure.style.transform = reduced.matches
      ? "translateX(-50%)"
      : `translate(-50%,${-16 * progress}%) scale(${1 + 0.28 * progress})`;
    // A frame can run after the preference changes but before the change event.
    if (reduced.matches) stamps = [];
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, W, H);
    if (progress === 1) {
      ctx.drawImage(art, ...dest);
      return;
    }
    if (progress) {
      ctx.beginPath();
      ctx.arc(W / 2, H * 0.49, progress * Math.hypot(W, H) * 0.54, 0, Math.PI * 2);
      ctx.save();
      ctx.clip();
      ctx.drawImage(art, ...dest);
      ctx.restore();
    }
    if (stamps.length && hover.naturalWidth) {
      ctx.beginPath();
      trail(ctx, now);
      ctx.save();
      ctx.clip();
      const scale = Math.max(W / hover.naturalWidth, H / hover.naturalHeight);
      const w = hover.naturalWidth * scale,
        h = hover.naturalHeight * scale;
      ctx.drawImage(hover, (W - w) / 2, (H - h) / 2, w, h);
      ctx.restore();
      if (stamps.length) schedule();
    }
  }
  function scroll() {
    const bounds = track.getBoundingClientRect();
    visible = !document.hidden && bounds.bottom > 0 && bounds.top < innerHeight;
    if (!visible) {
      leave();
      stamps = [];
      cancelAnimationFrame(frame);
      frame = 0;
      return;
    }
    const fraction = Math.max(0, -bounds.top / Math.max(1, bounds.height - hero.clientHeight));
    progress = reduced.matches ? Number(fraction >= 0.45) : Math.min(1, fraction / 0.85);
    hero.classList.toggle("scrollingScene", progress > 0);
    if (progress === 1) {
      stamps = [];
      leave();
    }
    onOpen(progress === 1);
    schedule();
  }
  function resize() {
    coarse = touch.matches;
    W = figure.clientWidth;
    H = figure.clientHeight;
    ratio = Math.min(devicePixelRatio, 2, Math.sqrt(4000000 / (W * H)));
    canvas.width = Math.round(W * ratio);
    canvas.height = Math.round(H * ratio);
    if (art.naturalWidth) dest = [0, 0, W, H];
    leave();
    stamps = [];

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
    if (e.pointerType !== "mouse") leave();
  });
  listen(window, "scroll", scroll);
  listen(document, "visibilitychange", scroll);
  listen(art, "load", resize);
  listen(hover, "load", schedule);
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
  };
}
