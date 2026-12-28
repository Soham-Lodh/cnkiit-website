import { crestFrame, crestRule, crests, star } from "../chapter/crests";
const { sin, cos } = Math;

// Rasterize the very same 76-unit seal used in the selector. Brighter
// edges sit above the copper body, with the broken outer ring set behind it.
function sampleMask(icon, target, heat) {
  const layer = document.createElement("canvas");
  const side = 456;
  layer.width = layer.height = side;
  const c = layer.getContext("2d");
  c.scale(side / 76, side / 76);
  c.strokeStyle = "#787878";
  c.lineWidth = 2;
  c.stroke(new Path2D(crestFrame));
  c.translate(6, 6);
  const path = new Path2D(crests[icon] || star);
  const light = c.createLinearGradient(0, 0, 44, 64);
  light.addColorStop(0, "#fff");
  light.addColorStop(0.34, "#bcbcbc");
  light.addColorStop(0.57, "#888");
  light.addColorStop(1, "#aaa");
  c.fillStyle = light;
  c.fill(path, crestRule(icon));
  c.clip(path, crestRule(icon));
  c.strokeStyle = "#fff";
  c.lineWidth = 1.25;
  c.stroke(path);
  const pixels = c.getImageData(0, 0, side, side).data;
  const lit = [];
  for (let i = 0; i < pixels.length; i += 4) if (pixels[i + 3] > 110) lit.push(i / 4);

  // Keep the sample order stable across shapes so nearby rows morph together.
  for (let k = 0; k < target.length; k += 3) {
    const i = k / 3;
    const jitter = (sin(i * 14.51) + 1) * 0.48;
    const id = lit[Math.floor(((i + jitter) * lit.length) / (target.length / 3))];
    const x = ((id % side) / side) * 2 - 1;
    const y = (Math.floor(id / side) / side) * 2 - 1;
    const tone = pixels[id * 4] / 255;
    const depth = sin(i * 47.08 + jitter * 11);
    target[k] = x;
    target[k + 1] = y;
    target[k + 2] = tone * 0.29 - (x * x + y * y) * 0.22 + depth * 0.07;
    heat[i] = tone * (0.91 + depth * 0.16);
  }
}

export function sculpture(canvas) {
  const context = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  const count = matchMedia("(pointer: coarse)").matches ? 6400 : 9200;
  const heat = new Float32Array(count);
  const points = new Float32Array(count * 3);
  const displacement = new Float32Array(count * 2);
  let pointer = null;
  const target = new Float32Array(points.length);
  let allowed = true,
    active = false,
    initialized = false,
    frame = 0,
    last = 0,
    spin = 0,
    tilt = 0;
  let drag = null,
    width = 0;
  function request() {
    if (active && allowed && !document.hidden && !frame) frame = requestAnimationFrame(paint);
  }
  function set(icon) {
    sampleMask(icon, target, heat);
    if (!initialized || motion.matches) {
      points.set(target);
      spin = tilt = 0;
      displacement.fill(0);
    }
    initialized = true;
    request();
  }
  const shades = [
    "#441706",
    "#752207",
    "#a6320b",
    "#ed480c",
    "#ff6926",
    "#ff984f",
    "#ffce95",
    "#fff5df",
  ];
  function paint(now) {
    frame = 0;
    if (!active || !allowed || document.hidden || !width) return;
    const dt = Math.min(50, Math.max(1, now - last));
    last = now;
    if (!motion.matches && !drag) {
      spin +=
        ((pointer ? pointer.x * 0.36 : sin(now * 0.0007) * 0.14) - spin) * Math.min(1, dt * 0.004);
      tilt +=
        ((pointer ? -pointer.y * 0.29 : sin(now * 0.001) * 0.06) - tilt) * Math.min(1, dt * 0.004);
    }
    const ease = motion.matches ? 1 : 1 - Math.exp(-dt * 0.006);
    const ca = cos(spin),
      sa = sin(spin),
      cb = cos(tilt),
      sb = sin(tilt);
    context.clearRect(0, 0, width, width);
    context.globalCompositeOperation = "lighter";
    for (let k = 0; k < points.length; k += 3) {
      for (let d = k; d < k + 3; d++) points[d] += (target[d] - points[d]) * ease;
      const x = ca * points[k] + sa * points[k + 2],
        depth = ca * points[k + 2] - sa * points[k];
      const y = cb * points[k + 1] - sb * depth,
        z = sb * points[k + 1] + cb * depth;
      const focal = 1 / (1 - z * 0.21);
      const i = k / 3,
        sx = 0.5 + x * 0.43 * focal,
        sy = 0.5 + y * 0.43 * focal;
      let dx = 0,
        dy = 0,
        power = 0;
      if (pointer && !motion.matches && !drag) {
        const ax = sx - 0.5 - pointer.x,
          ay = sy - 0.5 - pointer.y,
          d = ax * ax + ay * ay;
        if (d < 0.0225) {
          power = 1 - d / 0.0225;
          const f = (power * power * 0.078) / Math.sqrt(d + 0.00003);
          dx = (ax - 0.47 * ay) * f;
          dy = (ay + 0.47 * ax) * f;
        }
      }
      const rate = motion.matches ? 1 : Math.min(0.95, dt * (power ? 0.018 : 0.009));
      const a = i * 2;
      displacement[a] += (dx - displacement[a]) * rate;
      displacement[a + 1] += (dy - displacement[a + 1]) * rate;
      const glow = heat[i];
      const size = width * (0.00178 + glow * 0.00212 + (i % 67 === 0 ? 0.0016 : 0)) * focal;
      const light = Math.min(
        7,
        Math.max(0, Math.floor(glow * 6.6 + power * 3 + z * 0.85 + (i % 9 === 0 ? 0.9 : 0))),
      );
      context.fillStyle = shades[light];
      context.fillRect(
        width * (sx + displacement[a]),
        width * (sy + displacement[a + 1]),
        size,
        size,
      );
    }
    if (!motion.matches && !drag) request();
  }
  const observer = new IntersectionObserver(([entry]) => {
    active = entry.isIntersecting;
    if (active) request();
  });
  observer.observe(canvas);
  const resize = new ResizeObserver(() => {
    width = Math.min(1300, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio)));
    canvas.width = canvas.height = width;
    request();
  });
  resize.observe(canvas);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (!e.isPrimary) return;
      drag = { x: e.clientX, y: e.clientY, spin, tilt };
      canvas.setPointerCapture(e.pointerId);
    },
    options,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      if (!e.isPrimary) return;
      if (!drag) {
        if (e.pointerType === "mouse" && !motion.matches) {
          const rect = canvas.getBoundingClientRect();
          pointer = {
            x: (e.clientX - rect.left) / rect.width - 0.5,
            y: (e.clientY - rect.top) / rect.height - 0.5,
          };
          request();
        }
        return;
      }
      spin = drag.spin + (e.clientX - drag.x) * 0.012;
      tilt = drag.tilt - (e.clientY - drag.y) * 0.01;
      request();
    },
    options,
  );
  canvas.addEventListener(
    "lostpointercapture",
    () => {
      drag = null;
      request();
    },
    options,
  );
  canvas.addEventListener(
    "pointerleave",
    () => {
      pointer = null;
      request();
    },
    options,
  );
  document.addEventListener("visibilitychange", request, options);
  motion.addEventListener("change", request, options);
  return {
    set,
    enable(value) {
      allowed = value;
      if (value) request();
      else {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    },
    dispose() {
      controller.abort();
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
