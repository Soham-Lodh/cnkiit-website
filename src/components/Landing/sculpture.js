// Draw each crest once at selection time. Sample the lit area into a shallow
// 3D mask so the particles can move between emblems without loading textures.
const { sin, cos } = Math;
const crests = {
  FaCode:
    "M89 42 55 66 89 86 89 73 75 65 89 55Z M111 42 145 66 111 86 111 73 125 65 111 55Z M100 42 109 42 99 86 90 86Z",
  FaRobot: "M100 28 111 52 133 60 111 69 100 90 89 69 67 60 89 52Z M100 50 91 60 100 70 109 60Z",
  FaMobileScreen: "M100 26 132 57 100 88 68 57Z M100 42 84 57 100 72 116 57Z",
  FaShieldHalved: "M100 29 133 43Q133 70 100 89Q67 70 67 43Z M100 42 80 50 100 76Z",
  FaPaintbrush:
    "M100 85 Q42 77 60 44 Q95 46 100 85 M100 85 Q158 77 140 44 Q105 46 100 85 M100 70 Q72 48 100 25 Q128 48 100 70",
  FaTerminal: "M67 35 103 63 67 87V73L85 63 67 50Z M102 75H139V85H102Z",
  FaHandshake: "M100 85 65 55 65 38 100 66 135 38 135 55Z M100 58 79 38 100 27 121 38Z",
  FaBullhorn: "M52 43 100 60 148 43 131 63 100 70 69 63Z M72 69 100 77 128 69 100 91Z",
  FaUserShield: "M64 49 84 60 100 28 116 60 136 49 123 80 77 80Z",
  FaHashtag: "M72 35Q130 67 121 83L91 79Z M132 33 114 69 101 52Z M59 59 96 72 85 86Z",
  FaCloud: "M62 80Q42 80 42 62Q42 44 62 44Q68 26 90 28Q108 20 120 38Q146 36 148 60Q164 64 160 80Z M100 48 112 64 100 82 88 64Z",
  FaPenNib: "M100 24 126 58 108 90 100 76 92 90 74 58Z M100 46V72 M74 100H126V108H74Z M86 120H114V128H86Z",
  shuriken: "M100 24 112 70 158 56 126 90 152 138 106 114 100 168 88 116 46 136 78 96 40 54 92 72Z M100 78 116 96 100 116 84 96Z",
};
const hood =
  "M100 10Q52 11 29 63L16 104 40 151 62 166 29 103Q53 38 100 19Q147 38 171 103L138 166 160 151 184 104 171 63Q148 11 100 10 M36 96Q49 68 63 64L55 79 92 96 39 106Z M164 96Q151 68 137 64L145 79 108 96 161 106Z M45 113 94 127 74 127 56 121 85 147 48 131Z M155 113 106 127 126 127 144 121 115 147 152 131Z M100 119 146 139 130 166 100 192 70 166 54 139Z M100 130 69 143 94 177Z M106 137 128 147 107 174Z";
function sampleMask(icon, target) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 240;
  const ctx = canvas.getContext("2d");
  ctx.scale(1.2, 1.2);
  ctx.fill(new Path2D(hood), "evenodd");
  ctx.fill(new Path2D(crests[icon] || crests.shuriken), "evenodd");
  const data = ctx.getImageData(0, 0, 240, 240).data;
  const lit = [];
  for (let i = 3; i < data.length; i += 4) if (data[i] > 115) lit.push((i - 3) / 4);
  for (let i = 0; i < target.length; i += 3) {
    const pixel = lit[Math.floor((((i / 3) * 0.61803398875) % 1) * lit.length)];
    const x = ((pixel % 240) - 120) / 112,
      y = (Math.floor(pixel / 240) - 120) / 112;
    target[i] = x;
    target[i + 1] = y;
    target[i + 2] = 0.37 - 0.65 * x * x - 0.38 * y * y + sin(i * 17) * 0.05;
  }
}

export function sculpture(canvas) {
  const context = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion:reduce)");
  const rows = 44,
    columns = 164;
  const points = new Float32Array(rows * columns * 3);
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
    sampleMask(icon, target);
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
    const dt = Math.min(50, now - last);
    last = now;
    if (!motion.matches && !drag) {
      spin += (sin(now * 0.0007) * 0.26 - spin) * Math.min(1, dt * 0.004);
      tilt += (sin(now * 0.001) * 0.08 - tilt) * Math.min(1, dt * 0.004);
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
      const size = sizeFactor * width * (k % 69 === 0 ? 0.005 : 0.00325) * focal;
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
