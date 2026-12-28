import { createSteel } from "./forgedSteel";
import { cacheSteel } from "./steelFallback";
const clamp = (v) => Math.min(1, Math.max(0, v));

function ease(t, a, b) {
  const k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
}

function easeOutCubic(k) {
  return 1 - (1 - k) ** 3;
}

function easeInCubic(k) {
  return k * k * k;
}

function weapon(ctx, t, w, h, renderer) {
  // Timeline:
  // 1.42 -> 2.48: Rapid spin arrival from the ninja's release
  // 2.48 -> 3.90: Slowed/paused ~1.4s reading window with subtle physical light drift
  // 3.90 -> 4.64: Sharp spin-up exit slice off-screen into the main site
  const approachRaw = clamp((t - 1.42) / 1.06);
  const approach = easeOutCubic(approachRaw);
  const holdRaw = clamp((t - 2.48) / 1.42);
  const leaveRaw = clamp((t - 3.9) / 0.72);
  const leave = easeInCubic(leaveRaw);

  const arrivalSpin = -Math.PI * 4 * (1 - approachRaw) ** 2.6;
  const holdDrift = Math.sin(holdRaw * Math.PI * 2) * 0.028 * (1 - leaveRaw);
  const exitSpin = leave * Math.PI * 2.4;
  const spin = arrivalSpin + holdDrift + exitSpin;

  // Real physical 3D tilt (pitch & subtle yaw) showing off forged slab thickness
  const pitch = (1 - approach) * 0.48 + Math.sin(holdRaw * Math.PI) * 0.09 - leave * 0.6;
  const yaw = Math.sin(holdRaw * Math.PI * 2) * 0.09 * approach * (1 - leaveRaw);

  const baseSize = Math.min(w * 0.82, h * 0.82, 660);
  const size =
    (0.06 + 0.94 * approach) * baseSize * (1 + Math.sin(holdRaw * Math.PI) * 0.03 + leave * 0.65);

  const hand = Math.min(w * 1.02, h * 0.88) * (1 - ease(t, 1.42, 1.91));
  const cx = w * (0.5 + 1.38 * leave) - hand * 0.12;
  const cy = h * (0.5 - 0.05 * Math.sin(Math.PI * approach) - 0.18 * leave) - hand * 0.11;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-leave * 0.48);

  // Drop to the cached face if real-time shading repeatedly misses the
  // frame budget. Elapsed time still drives exactly the same trajectory.
  if (renderer.steel && renderer.last && t - renderer.last > 0.045) {
    if (++renderer.slowFrames >= 2) {
      renderer.steel.dispose();
      renderer.steel = null;
    }
  }
  renderer.last = t;
  const metal = renderer.steel?.render(spin, pitch, yaw, t);
  if (metal) ctx.drawImage(metal, -size / 2, -size / 2, size, size);
  else renderer.cached?.(ctx, size, spin, pitch, yaw, t);
  ctx.restore();
}

// The 8×8 sheet is one continuous shot. Pose 54 releases the star, 60 is
// the end of the follow-through and the remaining cells repeat that pose.
function runner(atlas) {
  const cell = atlas.width / 8;
  const buffer = document.createElement("canvas");
  buffer.width = buffer.height = cell - 2;
  const mix = buffer.getContext("2d", { alpha: false });
  const speed = 54 / 1.42;
  return (t) => {
    // Approach the final pose with a continuous velocity at release.
    const position = t <= 1.42 ? t * speed : 60 - 6 * Math.exp((-(t - 1.42) * speed) / 6);
    const nearest = Math.round(position);
    const u = position - nearest;
    // Quadratic B-spline weights sum to one. Blend at sprite resolution so
    // both 60 Hz and high-refresh displays see continuous sub-frame motion.
    mix.clearRect(0, 0, buffer.width, buffer.height);
    mix.globalCompositeOperation = "lighter";
    for (let offset = -1; offset <= 1; offset++) {
      const index = Math.max(0, Math.min(60, nearest + offset));
      const weight = offset === 0 ? 0.75 - u * u : 0.5 * (0.5 + offset * u) ** 2;
      // The atlas has a brighter key exposure every fourth cell.
      mix.globalAlpha = weight * (index % 4 === 0 ? 0.9 : 1.04);
      mix.drawImage(
        atlas,
        (index % 8) * cell + 1,
        Math.floor(index / 8) * cell + 1,
        cell - 2,
        cell - 2,
        0,
        0,
        cell - 2,
        cell - 2,
      );
    }
    return buffer;
  };
}

export function playIntro(canvas, atlas, title, fallbackUrl, finish) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    finish();
    return;
  }
  const renderer = { slowFrames: 0 };
  const pose = runner(atlas);
  const resolution = Math.min(
    896,
    Math.ceil(Math.min(innerHeight, innerWidth) * 0.82 * devicePixelRatio),
  );
  // Allocate the drawing buffer once and warm the material before the clock starts.
  try {
    renderer.steel = createSteel(title, resolution);
    const face = renderer.steel?.render(0, 0.055, 0, 2.63);
    if (face) {
      // Probe the actual GPU-to-canvas copy before the throw. Software
      // WebGL can otherwise stall the first two frames out of the hand.
      const beforeCopy = performance.now();
      renderer.cached = cacheSteel(face);
      if (performance.now() - beforeCopy > 45) {
        renderer.steel.dispose();
        renderer.steel = null;
      }
    }
  } catch {
    renderer.steel?.dispose();
    renderer.steel = null;
  }
  let fallback;
  if (!renderer.cached) {
    fallback = new Image();
    fallback.onload = () => {
      renderer.cached = cacheSteel(fallback, title);
    };
    fallback.onerror = finish;
    fallback.src = fallbackUrl;
  }
  let frame, start, w, h;
  function resize() {
    w = innerWidth;
    h = innerHeight;
    const ratio = Math.min(2, devicePixelRatio, 2000 / Math.max(w, h));
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.scale(ratio, ratio);
  }
  function draw(now) {
    start ??= performance.now();
    const t = Math.max(0, now - start) / 1000;
    if ((t >= 1.42 && !renderer.cached) || t >= 4.72) {
      finish();
      return;
    }
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, w, h);
    const light = ease(t, 0, 0.65) * (1 - ease(t, 4.08, 4.62));
    const r = Math.min(w, h) * 0.68;
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r);
    glow.addColorStop(
      0,
      "rgba(193,54,9," + (0.24 + 0.72 * ease(t, 0, 1.41) - 0.62 * ease(t, 1.5, 2.22)) + ")",
    );
    glow.addColorStop(0.49, "rgba(99,32,11,.22)");
    glow.addColorStop(1, "black");
    ctx.globalAlpha = light * 0.78;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    if (t < 2.04) {
      // Brake smoothly as the ninja plants the leading foot.
      const advance = t < 1.42 ? t : 1.42 + 0.17 * (1 - Math.exp(-(t - 1.42) / 0.17));
      const size = Math.min(w * 1.02, h * 0.88) * (0.09 + 0.9 * (advance / 1.66) ** 1.7);
      const x = w / 2 - 0.505 * size,
        y = h / 2 - 0.5 * size;
      // A pool of backlight and a soft contact shadow move with the feet.
      ctx.save();
      ctx.translate(w / 2, y + size * 0.94);
      ctx.scale(size * 0.59, size * 0.058);
      const floor = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      floor.addColorStop(0, "#000");
      floor.addColorStop(0.29, "#b0320c99");
      floor.addColorStop(1, "#ef410000");
      ctx.fillStyle = floor;
      ctx.globalAlpha = ease(t, 0, 0.5) * (1 - ease(t, 1.34, 1.78));
      ctx.fillRect(-1, -1, 2, 2);
      ctx.restore();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = ease(t, 0.01, 0.46) * (1 - ease(t, 1.5, 2.04));
      ctx.drawImage(pose(t), x, y, size, size);
      ctx.globalCompositeOperation = "source-over";
    }
    ctx.globalAlpha = 1;
    if (t >= 1.42) weapon(ctx, t, w, h, renderer);
    // Flecks converge at the vanishing point and streak past the camera.
    for (let i = 0; i < 72; i++) {
      const phase = (Math.abs(Math.sin(i * 47.08) * 982.51) + t * (0.23 + (i % 7) * 0.034)) % 1;
      const radius = r * phase ** 2,
        angle = i * 2.399 + Math.sin(i * 52.36) * 1.9;
      const dx = Math.cos(angle) * 1.65,
        dy = Math.sin(angle);
      ctx.strokeStyle = i % 4 ? "#fc6c22" : "#ffeac2";
      ctx.globalAlpha = light * phase * 0.84;
      ctx.lineWidth = 0.4 + phase * 1.4;
      ctx.beginPath();
      ctx.moveTo(w / 2 + radius * dx, h / 2 + radius * dy);
      const tail = radius * (1 - (t < 2.4 ? 0.053 : 0.009));
      ctx.lineTo(w / 2 + tail * dx, h / 2 + tail * dy);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    frame = requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(draw);
  return () => {
    window.removeEventListener("resize", resize);
    cancelAnimationFrame(frame);
    if (fallback) fallback.onload = fallback.onerror = null;
    renderer.steel?.dispose();
  };
}
