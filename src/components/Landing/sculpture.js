import { crests, star } from "../chapter/crests";
const { sin, cos } = Math;

// Draw one half of the kabuto, visor and layered face guard, then reflect it.
// Luminance drives each spark's heat, and distance from the nose drives depth.
function sampleMask(icon, target, heat) {
  const layer = document.createElement("canvas");
  layer.width = layer.height = 400;
  const c = layer.getContext("2d");
  c.scale(2, 2);
  function draw(d, intensity, stroke = 0, rule = "evenodd") {
    const path = new Path2D(d);
    c.fillStyle = c.strokeStyle = "rgb(" + [intensity, intensity, intensity].join(",") + ")";
    if (stroke) {
      c.lineWidth = stroke;
      c.stroke(path);
    } else c.fill(path, rule);
  }
  for (const side of [1, -1]) {
    c.save();
    c.translate(100, 0);
    c.scale(side, 1);
    // Katana hilt and wrapped grip behind the helmet
    draw("M55 70L81 34L88 40L62 77Z M49 63L72 80L70 84L46 67Z", 140);
    for (let n = 0; n < 6; n++)
      draw("M" + (80 - n * 4) + " " + (39 + n * 5.4) + "l4 1 -1 4 -4 -1Z", 2);
    draw("M0 18Q43 20 53 64L65 92 54 107 45 77 0 69Z", 68);
    draw("M0 18Q41 19 53 65M0 22Q31 23 39 58M0 22Q22 26 27 47", 177, 1.6);
    // Swept golden horns and folded brow
    draw("M16 62Q57 46 73 11Q70 47 29 68L12 75Z", 215);
    draw("M22 64Q53 51 67 27Q54 55 22 64", 76);
    draw("M0 75Q22 65 51 67L61 83 46 77 16 86 0 98Z", 126);
    draw("M1 94L17 83 45 76 59 81", 235, 1.7);
    draw(
      "M55 90 75 116 54 110 45 97Z M55 114 75 121 81 131 55 126Z M52 130 78 136 83 146 51 140Z M50 144 78 150 55 155 40 159Z",
      130,
    );
    draw("M55 114 74 120M53 130 78 136M51 144 77 150", 207, 1.2);
    // Eye, cheekbones and segmented face armour
    draw("M6 104L45 86 34 100 16 106Z", 255);
    draw("M40 89L9 103", 255, 3);
    draw("M0 102 14 119 43 104 50 119 40 150 19 177 0 188Z", 62);
    draw("M0 103 12 120 0 130Z M14 122 44 108 31 125 4 135Z", 168);
    draw("M49 114 39 150 20 175 0 188 5 177 35 147Z", 212);
    draw(
      "M0 138L28 128 24 137 0 145Z M0 150L23 142 18 151 0 157Z M0 162L15 156 10 165 0 171Z",
      151,
    );
    draw("M6 184L38 169 55 162 42 174Z", 98);
    c.restore();
  }
  c.beginPath();
  c.arc(100, 51, 24, 0, 2 * Math.PI);
  c.fillStyle = "black";
  c.fill();
  c.strokeStyle = "white";
  c.lineWidth = 1.3;
  c.stroke();
  c.save();
  c.translate(78, 29);
  c.scale(0.6875, 0.6875);
  draw(crests[icon] || star, 250, 0, icon === "FaHashtag" ? "nonzero" : "evenodd");
  c.restore();
  const pixels = c.getImageData(0, 0, 400, 400).data,
    lit = [];
  for (let i = 0; i < pixels.length; i += 4)
    if (pixels[i] > 20 && pixels[i + 3] > 110) lit.push(i / 4);
  for (let k = 0; k < target.length; k += 3) {
    const id = lit[Math.floor((((k / 3) * 0.61803398875) % 1) * lit.length)];
    const x = ((id % 400) - 200) / 205,
      y = (Math.floor(id / 400) - 200) / 205;
    target[k] = x;
    target[k + 1] = y;
    target[k + 2] = 0.33 - 0.64 * x * x - 0.34 * y * y + sin(k * 17) * 0.04;
    heat[k / 3] = pixels[id * 4] / 255;
  }
}
export function sculpture(canvas) {
  const context = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  const count = matchMedia("(pointer: coarse)").matches ? 8000 : 14200;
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
    width = 0,
    twist = 0,
    sizeFactor = 1;
  function request() {
    if (active && allowed && !document.hidden && !frame) frame = requestAnimationFrame(paint);
  }
  function set(icon) {
    sampleMask(icon, target, heat);
    if (!initialized || motion.matches) points.set(target);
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
      // Twist the model around its vertical axis before camera projection.
      const angle = twist * points[k + 1];
      const c = twist ? cos(spin + angle) : ca,
        s = twist ? sin(spin + angle) : sa;
      const x = c * points[k] + s * points[k + 2],
        depth = c * points[k + 2] - s * points[k];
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
      const size =
        sizeFactor * width * (0.00155 + glow * 0.0021 + (i % 67 === 0 ? 0.0016 : 0)) * focal;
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
    adjust(turns, scale) {
      twist = turns;
      sizeFactor = scale;
      request();
    },
    dispose() {
      controller.abort();
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    },
  };
}
