"use client";
import { useEffect, useRef } from "react";

const TRAIL_LENGTH = 26;
const MAX_STEP = 200 / (TRAIL_LENGTH - 1);
const sparkColors = ["#fff6e8", "#ffd4a3", "#ff7a3d", "#ff5b1f"];

const point = (x, y) => ({ x, y, vx: 0, vy: 0 });

function drawTrail(ctx, points) {
  const head = points[0];
  const tail = points[points.length - 1];
  const halo = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, 96);
  halo.addColorStop(0, "rgba(255, 91, 31, 0.14)");
  halo.addColorStop(1, "transparent");
  ctx.fillStyle = halo;
  ctx.fillRect(head.x - 96, head.y - 96, 192, 192);

  ctx.beginPath();
  ctx.moveTo(head.x, head.y);
  for (let i = 1; i < points.length - 1; i++) {
    const a = points[i];
    const b = points[i + 1];
    ctx.quadraticCurveTo(a.x, a.y, (a.x + b.x) / 2, (a.y + b.y) / 2);
  }
  const span = Math.hypot(tail.x - head.x, tail.y - head.y);
  if (span < 1) {
    ctx.strokeStyle = "#fff4e4";
  } else {
    const ink = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
    ink.addColorStop(0, "#fff4e4");
    ink.addColorStop(0.42, "#ff843e");
    ink.addColorStop(1, "#ff5b1f00");
    ctx.strokeStyle = ink;
  }
  ctx.lineWidth = 3;
  ctx.lineCap = ctx.lineJoin = "round";
  ctx.shadowBlur = 10 * (ctx.getTransform().a || 1);
  ctx.shadowColor = "#ff7a3d";
  ctx.stroke();
  ctx.shadowBlur = 0;
}

export default function Trail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const enabled = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    const trail = [];
    const sparks = [];
    const rings = [];
    let frame = 0;
    let pointerId = null;

    function animate() {
      frame = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let moving = false;
      for (let i = 1; i < trail.length; i++) {
        const p = trail[i];
        const prev = trail[i - 1];
        p.vx = (p.vx + (prev.x - p.x) * 0.45) * 0.5;
        p.vy = (p.vy + (prev.y - p.y) * 0.45) * 0.5;
        p.x += p.vx;
        p.y += p.vy;
        // Limit the whole arc to 200 CSS pixels even on fast pointer jumps.
        const dx = p.x - prev.x,
          dy = p.y - prev.y;
        const length = Math.hypot(dx, dy);
        if (length > MAX_STEP) {
          const ratio = MAX_STEP / length;
          p.x = prev.x + dx * ratio;
          p.y = prev.y + dy * ratio;
          p.vx *= ratio;
          p.vy *= ratio;
        }
        moving ||= Math.abs(p.vx) + Math.abs(p.vy) > 0.01;
      }
      if (moving && trail.length) drawTrail(ctx, trail);

      for (let i = rings.length - 1; i >= 0; i--) {
        const r = rings[i];
        r.life -= 0.045;
        if (r.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        const radius = r.maxR * (1 - r.life * r.life);
        ctx.globalAlpha = r.life * 0.75;
        ctx.strokeStyle = "#ff7a3d";
        ctx.lineWidth = Math.max(0.5, 2.2 * r.life);
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.life -= 0.028;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.22;
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (moving || sparks.length || rings.length) frame = requestAnimationFrame(animate);
    }

    const follow = (event) => {
      if (!enabled.matches || !event.isPrimary || event.pointerType !== "mouse") return;
      const { clientX: x, clientY: y } = event;
      if (pointerId !== event.pointerId || trail.length === 0) {
        pointerId = event.pointerId;
        trail.length = 0;
        for (let i = 0; i < TRAIL_LENGTH; i++) trail.push(point(x, y));
      }
      trail[0].x = x;
      trail[0].y = y;
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const burst = (event) => {
      if (!enabled.matches || !event.isPrimary || event.pointerType !== "mouse") return;
      follow(event);
      if (rings.length >= 4) rings.shift();
      rings.push({ x: event.clientX, y: event.clientY, maxR: 46, life: 1 });
      if (sparks.length > 72) sparks.splice(0, sparks.length - 72);
      for (let i = 0; i < 24; i++) {
        sparks.push({
          x: event.clientX,
          y: event.clientY,
          vx: (Math.random() - 0.5) * 16,
          vy: (Math.random() - 0.5) * 16,
          life: 1,
          color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
          radius: 1 + Math.random() * 3.2,
        });
      }
      if (!frame) frame = requestAnimationFrame(animate);
    };

    const leave = (event) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      trail.length = 0;
      if (!frame && (sparks.length || rings.length)) frame = requestAnimationFrame(animate);
    };

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pointerId = null;
      trail.length = sparks.length = rings.length = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const resize = () => {
      reset();
      const dpr = enabled.matches ? Math.min(devicePixelRatio || 1, 2) : 0;
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const controller = new AbortController();
    const options = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", follow, options);
    window.addEventListener("pointerdown", burst, options);
    window.addEventListener("pointercancel", leave, options);
    document.documentElement.addEventListener("pointerleave", leave, options);
    window.addEventListener("resize", resize, options);
    window.addEventListener("blur", reset, options);
    document.addEventListener("visibilitychange", reset, options);
    enabled.addEventListener("change", resize, options);
    return () => {
      controller.abort();
      reset();
    };
  }, []);

  return <canvas ref={canvasRef} className="cursorTrail" aria-hidden="true" />;
}
