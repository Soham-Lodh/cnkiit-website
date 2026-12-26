// Each domain is a parametric surface sampled on the same grid. Keeping the
// indices stable lets a new selection pick up in the middle of a transition.
const { sin, cos, PI } = Math;
const tau = PI * 2;

function point(icon, u, v, row) {
  const a = u * tau,
    b = v * tau;
  const orbit = (r, z, angle = a) => [r * cos(angle), r * sin(angle), z];
  switch (icon) {
    case "FaCode": {
      // trefoil
      const r = 0.59 + 0.25 * cos(3 * a) + 0.145 * cos(b);
      return orbit(r, 0.32 * sin(3 * a) + 0.145 * sin(b), 2 * a);
    }
    case "FaRobot": {
      // corrugated sphere
      const r = 0.74 + 0.105 * sin(8 * a + 3 * b) * sin(b / 2);
      return orbit(r * sin(b / 2), r * cos(b / 2));
    }
    case "FaMobileScreen": {
      // nested superellipses
      const r = 0.64 / Math.pow(cos(a) ** 8 + sin(a) ** 8, 1 / 8);
      return orbit(r * (0.96 + 0.04 * sin(b * 4)), v - 0.5, a + 0.45 * v);
    }
    case "FaShieldHalved": {
      // double pyramid
      const z = v * 2 - 1;
      return orbit(((1 - Math.abs(z)) * 0.94) / (Math.abs(cos(a)) + Math.abs(sin(a))), z);
    }
    case "FaPaintbrush": // twisted ribbon
      return orbit(0.69 + 0.28 * cos(2.5 * a) * sin(b), 0.31 * sin(2.5 * a) * sin(b));
    case "FaTerminal": // braided helix
      return [
        0.46 * cos(2 * a + b * 0.35 + (row % 2) * PI),
        u * 1.72 - 0.86,
        0.46 * sin(2 * a + b * 0.35 + (row % 2) * PI),
      ];
    case "FaHandshake":
      return orbit(0.68 + 0.18 * cos(2 * b), 0.35 * sin(3 * a) + 0.13 * sin(b), a + 0.3 * sin(b));
    case "FaBullhorn": {
      // three intersecting orbits
      const p = orbit(0.82 + 0.09 * cos(b), 0.09 * sin(b));
      const i = row % 3;
      return [p[i], p[(i + 1) % 3], p[(i + 2) % 3]];
    }
    case "FaUserShield":
    case "FaCloud":
      return orbit(0.7 + 0.16 * cos(b), 0.2 * sin(b) + 0.31 * sin(4 * a));
    case "FaHashtag":
      return orbit(0.54 + 0.29 * cos(5 * a + 2 * b), 0.42 * sin(b));
    default:
      return orbit(
        (0.7 + 0.21 * cos(6 * a)) * (0.86 + 0.14 * cos(b)),
        0.3 * sin(b) + 0.14 * cos(3 * a),
      );
  }
}

export function sculpture(canvas) {
  const context = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  const rows = 44,
    columns = 164;
  const points = new Float32Array(rows * columns * 3);
  const target = new Float32Array(points.length);
  let active = false,
    initialized = false,
    frame = 0,
    last = 0,
    spin = 0.24,
    tilt = -0.37;
  let drag = null,
    width = 0,
    twist = 0,
    sizeFactor = 1;
  function request() {
    if (active && !document.hidden && !frame) frame = requestAnimationFrame(paint);
  }
  function set(icon) {
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < columns; j++) {
        target.set(point(icon, j / columns, i / rows, i), (i * columns + j) * 3);
      }
    }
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
    if (!active || !width) return;
    const dt = Math.min(50, now - last);
    last = now;
    if (!motion.matches && !drag) spin += dt * 0.00028;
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
      const size = sizeFactor * width * (k % 69 === 0 ? 0.0048 : 0.0027) * focal;
      const light = Math.max(0, Math.min(7, Math.floor(3.5 + z * 4.2 + (k % 33 === 0 ? 1 : 0))));
      context.fillStyle = shades[light];
      context.fillRect(
        width * (0.5 + x * 0.43 * focal),
        width * (0.5 + y * 0.43 * focal),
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
      if (!drag || !e.isPrimary) return;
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
  document.addEventListener("visibilitychange", request, options);
  motion.addEventListener("change", request, options);
  return {
    set,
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
