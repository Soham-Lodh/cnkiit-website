// Orthographic projection with a changing camera distance. Rotate the blade
// in its own plane first, then roll the entire weapon to expose its spine.
const clamp = (v) => Math.max(0, Math.min(1, v));
function ease(t, a, b) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
const tau = Math.PI * 2;
function weapon(ctx, t, w, h, title) {
  const forward = ease(t, 1.42, 2.62),
    roll = ease(t, 2.35, 3.38),
    exit = ease(t, 4.67, 5.26);
  const angle = -tau * 2.6 * (1 - clamp((t - 1.42) / 1.65)) ** 2 + exit * 2.4;
  const pitch = ((0.3 * (1 - forward) + roll) * Math.PI) / 2 - exit * 1.5;
  const co = Math.cos(pitch),
    si = Math.sin(pitch),
    cos = Math.cos(angle),
    sin = Math.sin(angle);
  const size =
    (0.05 + 0.95 * forward) *
    ((1 - roll) * Math.min(w * 0.43, h * 0.402) + roll * Math.min(w * 0.755, h * 1.22, 800)) *
    (1 + 0.6 * exit);
  ctx.save();
  ctx.translate(
    w * (0.5 + exit * 1.55) - Math.min(w * 1.02, h * 0.88) * 0.128 * (1 - ease(t, 1.42, 1.91)),
    h * (0.5 - 0.105 * Math.sin(forward * Math.PI) - exit * 0.43) -
      Math.min(w * 1.02, h * 0.88) * 0.118 * (1 - ease(t, 1.42, 1.91)),
  );
  ctx.rotate(-0.21 * exit);
  ctx.scale(size, size);
  function point(x, y, z = 0) {
    return [x * cos - y * sin, (x * sin + y * cos) * co - z * si];
  }
  function poly(pts, fill, line, width = 0.002) {
    ctx.beginPath();
    pts.forEach((v, i) => (i ? ctx.lineTo(...point(...v)) : ctx.moveTo(...point(...v))));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (line) {
      ctx.lineWidth = width;
      ctx.strokeStyle = line;
      ctx.stroke();
    }
  }
  function metal(x, y, u, v, ...colors) {
    const g = ctx.createLinearGradient(x, y, u, v);
    colors.forEach((s, i) => g.addColorStop(i / (colors.length - 1), s));
    return g;
  }
  const steel = metal(
    -0.65,
    -0.59,
    0.56,
    0.7,
    "#444955",
    "#faffff",
    "#67737f",
    "#171a21",
    "#f1f7ff",
    "#925034",
    "#ffb573",
  );
  const body = metal(
    -0.34,
    -0.56,
    0.38,
    0.87,
    "#101319",
    "#637381",
    "#191f27",
    "#070a0e",
    "#534742",
    "#17151a",
  );
  const fire = metal(-0.6, -0.6, 0.35, 0.65, "#fff3c2", "#cd4713", "#5f1f0a", "#ff5719", "#ffd19a");
  function quarter(q, pts, z) {
    return pts
      .map(([x, y]) => [x, y, z])
      .map(
        ([x, y]) =>
          [
            [x, y, z],
            [-y, x, z],
            [-x, -y, z],
            [y, -x, z],
          ][q],
      );
  }
  // Separate sharpened bevels and recessed blade faces.
  const outline = [
    [0, -1],
    [0.105, -0.57],
    [0.205, -0.33],
    [0.33, -0.205],
    [0.57, -0.105],
    [1, 0],
  ];
  for (let i = 0; i < 4; i++) {
    const edge = quarter(i, outline, -0.038),
      top = quarter(i, outline, 0.038);
    for (const side of [edge, top])
      for (const v of side) v[2] *= 1 - 0.98 * Math.max(Math.abs(v[0]), Math.abs(v[1]));
    poly(
      [...edge, ...top.slice().reverse()],
      metal(0, -0.03, 0, 0.03, "#f5faff", "#6e7884", "#262630", "#ff7d32"),
      "#a38372",
    );
  }
  for (let i = 0; i < 4; i++) {
    const face = (pts) =>
      quarter(i, pts, 0.038).map(([x, y, z]) => [
        x,
        y,
        z * (1 - 0.98 * Math.max(Math.abs(x), Math.abs(y))),
      ]);
    poly(face([[0, 0], ...outline]), body);
    poly(
      face([
        [0, -1],
        [0.105, -0.57],
        [0.205, -0.33],
        [0.33, -0.205],
        [0.57, -0.105],
        [1, 0],
        [0.45, -0.052],
        [0.285, -0.153],
        [0.155, -0.29],
        [0.055, -0.51],
      ]),
      steel,
      "#ffffff85",
    );
    poly(
      face([
        [0, -0.99],
        [0.05, -0.48],
        [0.14, -0.285],
        [0, -0.23],
      ]),
      "#0006",
    );
    poly(
      face([
        [0, -0.92],
        [0, -0.24],
        [0.018, -0.37],
      ]),
      steel,
    );
    poly(
      face([
        [0.036, -0.37],
        [0.049, -0.32],
        [0.109, -0.251],
        [0.056, -0.27],
      ]),
      fire,
    );
    poly(
      face([
        [0.145, -0.145],
        [0.194, -0.164],
        [0.242, -0.24],
        [0.167, -0.195],
      ]),
      fire,
    );
  }
  function ring(r, z, color, n = 64) {
    poly(
      Array.from({ length: n }, (_, i) => [
        r * Math.cos((tau * i) / n),
        r * Math.sin((tau * i) / n),
        z,
      ]),
      color,
    );
  }
  ring(0.255, 0.04, steel, 8);
  ring(0.24, 0.045, body, 8);
  ring(0.199, 0.05, fire);
  ring(0.19, 0.052, "#121317");
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48;
    poly(
      [0.15, i % 4 ? 0.162 : 0.18].map((r) => [r * Math.cos(a), r * Math.sin(a), 0.054]),
      null,
      steel,
      0.005,
    );
  }
  ring(0.129, 0.06, steel);
  ring(0.105, 0.062, "#000");
  // The raised metal spine, lettering and pins share one local plane.
  if (roll > 0) {
    ctx.save();
    ctx.globalAlpha = ease(roll, 0, 0.42);
    ctx.transform(cos, sin * co, 0, si, 0, 0.23 * co);
    const plate = [
      [-0.59, 0],
      [-0.48, -0.086],
      [0.48, -0.086],
      [0.59, 0],
      [0.48, 0.086],
      [-0.48, 0.086],
    ];
    ctx.beginPath();
    plate.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = metal(
      0,
      -0.086,
      0,
      0.086,
      "#f5faff",
      "#56606d",
      "#151920",
      "#08090c",
      "#14161b",
      "#a6461c",
      "#ffb877",
    );
    ctx.fill();
    ctx.clip();
    ctx.scale(0.965, 0.81);
    ctx.beginPath();
    plate.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.closePath();
    ctx.fillStyle = metal(
      -0.43,
      -0.13,
      0.46,
      0.14,
      "#050507",
      "#3a4047",
      "#15171c",
      "#08090d",
      "#30221c",
      "#0e0d0e",
    );
    ctx.fill();
    for (let i = 0; i < 39; i++) {
      ctx.fillStyle = i % 3 ? "#ffffff08" : "#0002";
      ctx.fillRect(-0.59, -0.08 + i * 0.004, 1.2, 0.001);
    }
    ctx.strokeStyle = fire;
    ctx.lineWidth = 0.002;
    ctx.stroke();
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.arc(side * 0.47, 0, 0.022, 0, tau);
      ctx.fillStyle = steel;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(side * 0.47, 0, 0.013, 0, tau);
      ctx.fillStyle = "#13151b";
      ctx.fill();
    }
    ctx.scale(0.001, 0.001);
    ctx.font = '800 78px "Manrope Variable", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#000";
    ctx.fillText(title, 0, 6, 837);
    ctx.fillStyle = metal(0, -31, 0, 34, "#ffca93", "#fffcf2", "#fff7e6", "#ffad6f");
    ctx.fillText(title, 0, 1, 837);
    const x = -880 + 1700 * ease(t, 3.15, 4.53);
    ctx.fillStyle = metal(x - 135, 0, x + 135, 0, "#ffffff00", "#ffeca22e", "#ffffff00");
    ctx.fillRect(-620, -100, 1240, 200);
    ctx.restore();
  }
  ctx.restore();
}

// Two strides followed by a wind-up, release and follow-through.
// Each cel is a distinct full-body pose, with the eyes registered at x=.54.
export function playIntro(canvas, atlas, title, finish) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    finish();
    return;
  }
  const cell = atlas.width / 4;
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
    start ??= now;
    const t = (now - start) / 1000;
    if (t >= 5.3) {
      finish();
      return;
    }
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, w, h);
    const light = ease(t, 0, 0.65) * (1 - ease(t, 4.68, 5.18));
    const r = Math.min(w, h) * 0.68;
    const glow = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, r);
    glow.addColorStop(0, t < 1.8 ? "#343e47" : "#352216");
    glow.addColorStop(1, "black");
    ctx.globalAlpha = light * 0.78;
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    if (t < 2.04) {
      const cel = Math.min(23, Math.floor(t / 0.067));
      const index = cel < 16 ? cel % 8 : cel - 8;
      const size = Math.min(w * 1.02, h * 0.88) * (0.09 + 0.9 * Math.min(1, t / 1.66) ** 1.7);
      const x = w / 2 - 0.54 * size,
        y = h / 2 - 0.5 * size;
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = ease(t, 0.01, 0.46) * (1 - ease(t, 1.5, 2.04));
      ctx.drawImage(
        atlas,
        cell * (index % 4) + 1,
        cell * Math.floor(index / 4) + 1,
        cell - 2,
        cell - 2,
        x,
        y,
        size,
        size,
      );
      ctx.globalCompositeOperation = "source-over";
    }
    ctx.globalAlpha = 1;
    if (t >= 1.42) weapon(ctx, t, w, h, title);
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
  };
}
