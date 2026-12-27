const clamp = (v) => Math.min(1, Math.max(0, v));
function ease(t, a, b) {
  const k = clamp((t - a) / (b - a));
  return k * k * (3 - 2 * k);
}
// Four swept cutting edges. The longer leading tip points right at rest.
const tips = [
  [0, -1],
  [1.42, 0],
  [0, 1],
  [-0.97, 0],
];
const edges = tips.map(([x, y], i) => {
  const [u, v] = tips[(i + 1) % 4];
  return Array.from({ length: 33 }, (_, j) => {
    const a = j / 32,
      b = 1 - a;
    return [
      x * b * b + u * a * a + 0.23 * a * b * (x + u),
      y * b * b + v * a * a + 0.23 * a * b * (y + v),
    ];
  });
});

function weapon(ctx, t, w, h, title) {
  const approach = ease(t, 1.42, 2.46),
    turn = ease(t, 2.82, 3.85),
    leave = ease(t, 4.8, 5.27);
  const spin = -Math.PI * 5 * (1 - clamp((t - 1.42) / 1.16)) ** 2;
  const pitch = (1 - approach) * 0.24 + turn * (Math.PI / 2) - leave * 1.15;
  const cos = Math.cos(spin),
    sin = Math.sin(spin),
    c = Math.cos(pitch),
    s = Math.sin(pitch);
  const size =
    (0.055 + 0.945 * approach) *
    ((1 - turn) * Math.min(w * 0.377, h * 0.428) + turn * Math.min(w * 0.535, h * 0.9, 800));
  const hand = Math.min(w * 1.02, h * 0.88) * (1 - ease(t, 1.42, 1.91));
  ctx.save();
  ctx.translate(
    w * (0.5 + 1.53 * leave) - hand * 0.128 - size * 0.21 * approach,
    h * (0.5 - 0.09 * Math.sin(Math.PI * approach) - 0.29 * leave) - hand * 0.118,
  );
  ctx.rotate(-leave * 0.57);
  ctx.scale(size, size);
  const project = ([x, y], z = 0) => [x * cos - y * sin, (x * sin + y * cos) * c - z * s];
  function path(points, fill, stroke, line = 0.002) {
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }
  function metal(x, y, u, v, ...colors) {
    const g = ctx.createLinearGradient(x, y, u, v);
    colors.forEach((color, i) => g.addColorStop(i / (colors.length - 1), color));
    return g;
  }
  const shine = metal(
    -0.6,
    -0.6,
    0.66,
    0.65,
    "#48505e",
    "#fbfeff",
    "#74808f",
    "#23232c",
    "#e8f4ff",
    "#936040",
    "#ffe6c4",
  );
  const iron = metal(
    -0.18,
    -0.75,
    0.52,
    0.86,
    "#15171e",
    "#536375",
    "#202531",
    "#090b12",
    "#36363b",
    "#101217",
  );

  // Extrude the same outline. Taper both faces down to a sharp edge at the tips.
  const thickness = ([x, y]) =>
    0.115 *
    (1 - Math.min(1, Math.max(Math.abs(y) * (1 - turn), x > 0 ? x / 1.42 : -x / 0.97)) ** 4);
  const front = (p) => project(p, thickness(p)),
    back = (p) => project(p, -thickness(p));
  const side = metal(
    0,
    -0.116,
    0,
    0.116,
    "#f6ffff",
    "#555f6f",
    "#14161f",
    "#24252c",
    "#08090d",
    "#41251e",
    "#ff893e",
  );
  const outline = edges.flat();
  path(outline.map(back), iron, shine);
  for (const i of [0, 3, 2, 1]) {
    const edge = edges[i];
    path([...edge.map(front), ...edge.map(back).reverse()], side, shine);
  }
  // Bevels catch the light as each blade turns past the camera.
  if (c > 0.05) {
    ctx.save();
    ctx.globalAlpha = ease(c, 0.05, 0.22);
    path(outline.map(front), iron);
    for (const [i, edge] of edges.entries()) {
      const inner = edge.map(([x, y], j) => {
        const cut = 0.18 * Math.sin((Math.PI * j) / 32);
        return front([x * (1 - cut), y * (1 - cut)]);
      });
      path([...edge.map(front), ...inner.reverse()], shine, i < 2 ? "#eff8ff" : "#ff8b49");
      const tip = tips[i],
        ridge = edge[10];
      path([front(tip), front(ridge), front([0, 0])], "#06091236");
    }
    ctx.restore();
  }
  // Engraved face monogram stays on the broad face as it turns away.
  ctx.save();
  ctx.transform(cos, sin * c, -sin, cos * c, 0, -0.144 * s);
  ctx.globalAlpha = 1 - ease(turn, 0.44, 0.89);
  ctx.scale(0.001, 0.001);
  ctx.font = "400 298px Anton, Impact, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const initials = title
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  ctx.fillStyle = "#05060a";
  ctx.fillText(initials, 16, 18);
  ctx.fillStyle = metal(0, -124, 0, 135, "#ffe7bb", "#ff984d", "#ff591e", "#cb4319");
  ctx.fillText(initials, 16, 9);
  ctx.restore();
  if (turn > 0.33) {
    ctx.save();
    ctx.globalAlpha = ease(turn, 0.67, 0.96) * (1 - ease(leave, 0.02, 0.45));
    ctx.translate(0.2, c * 0.28);
    ctx.scale(0.001, 0.001 * s);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "400 128px Anton, Impact, sans-serif";
    const label = title.toUpperCase();
    ctx.fillStyle = "#000";
    ctx.fillText(label, 0, 13, 1370);
    ctx.fillStyle = metal(0, -63, 0, 62, "#fff5db", "#ffffff", "#ffbc84");
    ctx.fillText(label, 0, 5, 1370);
    const x = -990 + 2100 * ease(t, 3.56, 4.79);
    ctx.fillStyle = metal(x - 105, 0, x + 105, 0, "#ffffff00", "#ffce8c33", "#ffffff00");
    ctx.fillRect(-790, -70, 1580, 150);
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
