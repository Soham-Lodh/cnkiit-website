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

// Fast deterministic value noise for organic forged steel scale & hammer pitting
function hash2(x, y) {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

function vnoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y) {
  return (
    0.5 * vnoise(x, y) +
    0.25 * vnoise(x * 2.07 + 13.1, y * 2.07 + 7.4) +
    0.15 * vnoise(x * 4.13 + 3.2, y * 4.13 + 19.8) +
    0.1 * vnoise(x * 8.21 + 29.3, y * 8.21 + 11.7)
  );
}

// Authentic museum-grade Japanese 4-point hira-shuriken (jūjiken) SDF geometry
// Tips at ±0.94, robust ~30° point angle, solid waist ~0.485
const TIP = 0.94;
const C_ARC = 1.28;
const R_ARC = Math.hypot(C_ARC - TIP, C_ARC); // ~1.3244
const BEVEL_W = 0.145; // Wide realistic flat-V ground steel cutting bevel
const PLATE_R = 0.39; // Solid forged center face carrying the engraved mark

function sdfShuriken(u, v) {
  const ax = Math.abs(u);
  const ay = Math.abs(v);
  // Positive inside the forged steel star, zero precisely on every curved cutting edge
  return Math.hypot(ax - C_ARC, ay - C_ARC) - R_ARC;
}

// Bake a photorealistic 512x512 forged high-carbon steel shuriken (kuro-uchi oxide core +
// bright grinder-finished cutting bevels + normal-mapped physically engraved text)
function bakeShurikenTexture(title) {
  const S = 512;
  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = S;
  faceCanvas.height = S;
  const fctx = faceCanvas.getContext("2d");

  // Also bake a dark machined slab silhouette for realistic 3D edge extrusion layers
  const edgeCanvas = document.createElement("canvas");
  edgeCanvas.width = S;
  edgeCanvas.height = S;
  const ectx = edgeCanvas.getContext("2d");

  // 1. Render full title into an offscreen mask to build a true physical engraving heightmap
  const etchCanvas = document.createElement("canvas");
  etchCanvas.width = S;
  etchCanvas.height = S;
  const mctx = etchCanvas.getContext("2d");
  mctx.fillStyle = "#000";
  mctx.fillRect(0, 0, S, S);
  mctx.fillStyle = "#fff";
  mctx.textAlign = "center";
  mctx.textBaseline = "middle";

  const parts = title.toUpperCase().split(" ");
  const line1 = parts.slice(0, 2).join(" "); // "CODING NINJAS"
  const line2 = parts.slice(2).join(" "); // "KIIT CHAPTER"

  // Draw slightly softened edges so the normal solver produces real chamfered carved grooves
  mctx.filter = "blur(0.55px)";
  mctx.font = "400 38px Anton, Impact, sans-serif";
  const w1 = mctx.measureText(line1).width;
  const maxW1 = S * 0.255;
  mctx.save();
  mctx.translate(S / 2, S / 2 - 15);
  mctx.scale(w1 > maxW1 ? maxW1 / w1 : 1, 1);
  mctx.fillText(line1, 0, 0);
  mctx.restore();

  // Machined hairline divider groove between both lines
  mctx.fillRect(S / 2 - 44, S / 2 + 7, 88, 1.9);

  mctx.font = "700 22px Manrope Variable, Manrope, system-ui, sans-serif";
  const w2 = mctx.measureText(line2).width;
  const maxW2 = S * 0.225;
  mctx.save();
  mctx.translate(S / 2, S / 2 + 23);
  mctx.scale(w2 > maxW2 ? maxW2 / w2 : 1, 1);
  mctx.fillText(line2, 0, 0);
  mctx.restore();
  mctx.filter = "none";

  const etchData = mctx.getImageData(0, 0, S, S).data;

  // 2. Build heightfield (H) + surface zone classification for every pixel
  const H = new Float32Array(S * S);
  const inside = new Uint8Array(S * S);
  const zoneBevel = new Float32Array(S * S); // 0 = forged oxide core, 1 = ground steel bevel
  const zonePlate = new Float32Array(S * S); // subtle recessed brushed ring
  const grain = new Float32Array(S * S);
  const etchVal = new Float32Array(S * S);

  for (let py = 0; py < S; py++) {
    const v = (py / (S - 1)) * 2 - 1;
    for (let px = 0; px < S; px++) {
      const u = (px / (S - 1)) * 2 - 1;
      const idx = py * S + px;
      const d = sdfShuriken(u, v);
      if (d < -0.006) continue;
      inside[idx] = d >= 0 ? 2 : 1; // 2 = solid, 1 = anti-aliased edge rim

      const r = Math.hypot(u, v);
      const ax = Math.abs(u);
      const ay = Math.abs(v);

      // Authentic organic hammer-forged oxide scale + pitting across blade body
      const forge = fbm(u * 12 + 4.1, v * 12 + 2.3);
      const fine = vnoise(u * 65 + 8.7, v * 65 + 1.9);
      const pit = Math.max(0, 0.42 - fbm(u * 26 + 9.2, v * 26 + 5.7)) * 0.65;

      // Ground bevel zone along all four concave cutting edges (flat-V grind!)
      const bFactor = d < BEVEL_W ? 1 - smoothstep(BEVEL_W - 0.014, BEVEL_W + 0.006, d) : 0;
      zoneBevel[idx] = bFactor;

      // Perpendicular grinder brush lines across the ground steel bevels
      const ang = Math.atan2(ay - C_ARC, ax - C_ARC);
      const bevelBrush = (vnoise(ang * 190, d * 24) - 0.5) * 0.16;
      const coreBrush = (vnoise(u * 110, v * 16) - 0.5) * 0.08 + (vnoise(u * 18, v * 110) - 0.5) * 0.05;

      // Subtle flat concentric turned collar around the engraved center
      const ringDist = Math.abs(r - PLATE_R);
      const ringGroove = ringDist < 0.016 ? Math.cos((ringDist / 0.016) * (Math.PI / 2)) ** 2 : 0;
      const lathed = r < PLATE_R ? (Math.sin(r * 420 + vnoise(u * 18, v * 18) * 1.4) * 0.5 + (vnoise(r * 180, ang * 4) - 0.5)) * 0.032 : 0;
      zonePlate[idx] = r < PLATE_R ? 1 - smoothstep(PLATE_R - 0.012, PLATE_R, r) : 0;

      // Heightfield: bevel slopes steeply from 0 at cutting edge up to 1.0 at shinogi line
      let h = Math.min(1, Math.max(0, d / BEVEL_W));
      // Slight rounded shoulder transition at the grind line for natural specular catch
      h = h < 1 ? Math.pow(h, 0.92) : 1.0;

      // Forged core texture & hammer dimples — softer inside the lapped engraving face
      // so the carved letters read razor-sharp while the outer blades stay raw hand-forged iron
      const plateSmooth = r < PLATE_R ? 0.28 : 1.0;
      const metalDetail =
        ((forge - 0.5) * 0.055 - pit) * (1 - bFactor * 0.85) * plateSmooth;
      h += metalDetail + (fine - 0.5) * 0.011 * plateSmooth;
      h += bevelBrush * 0.055 * bFactor + coreBrush * 0.032 * (1 - bFactor) * plateSmooth + lathed * 0.032;

      // Subtle machined circular collar groove
      h -= ringGroove * 0.065;

      // Physical laser/stamped engraving depth subtracted straight into the steel heightfield
      const e = etchData[idx * 4] / 255;
      etchVal[idx] = e;
      if (e > 0.01) {
        h -= e * 0.14;
      }

      H[idx] = h;
      grain[idx] = forge * 0.6 + fine * 0.25 + (bFactor ? bevelBrush : coreBrush);
    }
  }

  // 3. Shade every pixel with physically based Blinn-Phong + Schlick Fresnel + studio HDR environment
  const faceImg = fctx.createImageData(S, S);
  const edgeImg = ectx.createImageData(S, S);
  const fd = faceImg.data;
  const ed = edgeImg.data;

  // Key softbox light (cool white-silver from upper-left), fill sky light, and warm ember rim bounce (lower-right)
  const norm3 = (x, y, z) => {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  };
  const L1 = norm3(-0.56, -0.62, 0.55); // Studio softbox key
  const L2 = norm3(0.72, 0.52, 0.45); // Warm ember scene bounce
  const L3 = norm3(0.18, -0.88, 0.44); // Cool overhead rim
  const V = [0, 0, 1];
  const H1 = norm3(L1[0] + V[0], L1[1] + V[1], L1[2] + V[2]);
  const H2 = norm3(L2[0] + V[0], L2[1] + V[1], L2[2] + V[2]);
  const H3 = norm3(L3[0] + V[0], L3[1] + V[1], L3[2] + V[2]);

  for (let py = 1; py < S - 1; py++) {
    const v = (py / (S - 1)) * 2 - 1;
    for (let px = 1; px < S - 1; px++) {
      const u = (px / (S - 1)) * 2 - 1;
      const idx = py * S + px;
      if (!inside[idx]) continue;

      const d = sdfShuriken(u, v);
      const alpha = Math.round(clamp((d + 0.0045) / 0.0065) * 255);
      const p4 = idx * 4;

      // Edge extrusion slab pixel (dark oil-quenched high-carbon steel)
      const edgeNoise = 0.72 + grain[idx] * 0.42;
      ed[p4] = Math.round(28 * edgeNoise);
      ed[p4 + 1] = Math.round(31 * edgeNoise);
      ed[p4 + 2] = Math.round(38 * edgeNoise);
      ed[p4 + 3] = alpha;

      // Finite-difference surface normal from exact steel heightfield (including engraved letters!)
      const dzdx = (H[idx + 1] - H[idx - 1]) * 4.2;
      const dzdy = (H[idx + S] - H[idx - S]) * 4.2;
      const [nx, ny, nz] = norm3(-dzdx, -dzdy, 1.0);

      const bevel = zoneBevel[idx];
      const plate = zonePlate[idx];
      const etch = etchVal[idx];
      const g = grain[idx];

      // Base material albedo:
      // - Blackened forged oxide core (kuro-uchi): dark charcoal iron ~[34, 37, 44]
      // - Freshly ground steel bevel edge: bright cool high-carbon steel ~[176, 184, 196]
      // - Subtle brushed center face: oiled gunmetal ~[58, 63, 72]
      // - Recessed etched cavity: darker matte oxidized steel ~[14, 16, 21]
      const coreMix = 1 - bevel;
      let baseR = 32 * coreMix + 178 * bevel;
      let baseG = 35 * coreMix + 186 * bevel;
      let baseB = 42 * coreMix + 198 * bevel;

      // Slight oiled satin sheen across center medallion
      baseR += plate * 20;
      baseG += plate * 22;
      baseB += plate * 25;

      // Subtle natural steel patina / forging variation
      const patina = 0.8 + g * 0.42;
      baseR *= patina;
      baseG *= patina;
      baseB *= patina;

      // Micro-wear bright edge right along the razor cutting perimeter
      const edgeWear = clamp(1 - d / 0.018);
      baseR += edgeWear * 72;
      baseG += edgeWear * 74;
      baseB += edgeWear * 78;

      // Etched laser/acid-engraved groove darkens the bottom while keeping metal grain visible
      if (etch > 0.02) {
        const etchDark = 1 - etch * 0.68;
        baseR *= etchDark;
        baseG *= etchDark;
        baseB *= etchDark;
      }

      // Physically based lighting terms
      const ndl1 = Math.max(0, nx * L1[0] + ny * L1[1] + nz * L1[2]);
      const ndl2 = Math.max(0, nx * L2[0] + ny * L2[1] + nz * L2[2]);
      const ndl3 = Math.max(0, nx * L3[0] + ny * L3[1] + nz * L3[2]);

      const ndh1 = Math.max(0, nx * H1[0] + ny * H1[1] + nz * H1[2]);
      const ndh2 = Math.max(0, nx * H2[0] + ny * H2[1] + nz * H2[2]);
      const ndh3 = Math.max(0, nx * H3[0] + ny * H3[1] + nz * H3[2]);

      // Rougher matte core vs crisper shiny ground steel bevel
      const shininess = bevel > 0.5 ? 58 : plate > 0.5 ? 36 : 22;
      const specStrength = (bevel > 0.5 ? 1.15 : plate > 0.5 ? 0.58 : 0.42) * (1 - etch * 0.55);

      const spec1 = Math.pow(ndh1, shininess) * specStrength;
      const spec2 = Math.pow(ndh2, shininess * 0.65) * specStrength * 0.52;
      const spec3 = Math.pow(ndh3, shininess * 0.9) * specStrength * 0.48;

      // Simple fake studio HDR reflection band (gives authentic chrome/steel glint across bevels!)
      const envY = ny * 0.9 + nx * 0.35;
      const envBand =
        Math.exp(-((envY + 0.32) ** 2) / 0.032) * (0.28 + bevel * 0.52) +
        Math.exp(-((envY - 0.55) ** 2) / 0.08) * (0.1 + bevel * 0.22);

      // Ambient occlusion slightly darkens deep etched grooves and the machined collar seam
      const ao = 1 - etch * 0.35;

      const diff1 = ndl1 * 0.82;
      const diff2 = ndl2 * 0.28;
      const diff3 = ndl3 * 0.22;

      let r = baseR * (0.22 + diff1 + diff3 * 0.95) * ao + baseR * diff2 * 1.15;
      let gn = baseG * (0.22 + diff1 + diff3 * 0.98) * ao + baseG * diff2 * 0.78;
      let b = baseB * (0.24 + diff1 * 1.04 + diff3 * 1.08) * ao + baseB * diff2 * 0.58;

      // Cool key specular + studio band + warm ember bounce specular
      r += spec1 * 238 + spec3 * 212 + envBand * 165 + spec2 * 255;
      gn += spec1 * 244 + spec3 * 224 + envBand * 176 + spec2 * 142;
      b += spec1 * 255 + spec3 * 242 + envBand * 194 + spec2 * 82;

      fd[p4] = Math.min(255, Math.max(0, Math.round(r)));
      fd[p4 + 1] = Math.min(255, Math.max(0, Math.round(gn)));
      fd[p4 + 2] = Math.min(255, Math.max(0, Math.round(b)));
      fd[p4 + 3] = alpha;
    }
  }

  fctx.putImageData(faceImg, 0, 0);
  ectx.putImageData(edgeImg, 0, 0);
  const sheenCanvas = document.createElement("canvas");
  sheenCanvas.width = S;
  sheenCanvas.height = S;
  return { face: faceCanvas, edge: edgeCanvas, sheen: sheenCanvas };
}

function smoothstep(a, b, x) {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function weapon(ctx, t, w, h, textures) {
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

  const cosSpin = Math.cos(spin);
  const sinSpin = Math.sin(spin);
  const scaleX = Math.max(0.18, Math.cos(yaw));
  const scaleY = Math.max(0.28, Math.cos(pitch));

  const baseSize = Math.min(w * 0.82, h * 0.82, 660);
  const size =
    (0.06 + 0.94 * approach) * baseSize * (1 + Math.sin(holdRaw * Math.PI) * 0.03 + leave * 0.65);

  const hand = Math.min(w * 1.02, h * 0.88) * (1 - ease(t, 1.42, 1.91));
  const cx = w * (0.5 + 1.38 * leave) - hand * 0.12;
  const cy = h * (0.5 - 0.05 * Math.sin(Math.PI * approach) - 0.18 * leave) - hand * 0.11;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(-leave * 0.48);

  // Subtle natural grounding shadow without creating a dark blotch halo
  ctx.save();
  ctx.shadowColor = "rgba(0, 0, 0, 0.42)";
  ctx.shadowBlur = size * 0.04;

  // Extrude 7 stacked dark oil-quenched high-carbon steel slab layers for real 4mm thickness
  const depthX = Math.sin(yaw) * size * 0.042;
  const depthY = Math.sin(pitch) * size * 0.042;
  const layers = 7;
  for (let i = layers; i >= 1; i--) {
    const f = i / layers;
    ctx.save();
    ctx.translate(depthX * f, depthY * f);
    ctx.scale(scaleX, scaleY);
    ctx.rotate(spin);
    ctx.globalAlpha = 0.85;
    ctx.drawImage(textures.edge, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  ctx.restore();

  // Front photorealistic PBR forged steel face
  ctx.save();
  ctx.scale(scaleX, scaleY);
  ctx.rotate(spin);
  ctx.drawImage(textures.face, -size / 2, -size / 2, size, size);

  // Moving studio softbox reflection clipped strictly to the exact steel shuriken silhouette
  const sweepP = clamp((t - 2.1) / 1.8);
  if (sweepP > 0 && sweepP < 1) {
    const sCanvas = textures.sheen;
    const sctx = sCanvas.getContext("2d");
    const S = sCanvas.width;
    sctx.clearRect(0, 0, S, S);
    const sx = (-0.65 + sweepP * 1.3) * S;
    const sheen = sctx.createLinearGradient(sx - S * 0.14, 0, sx + S * 0.14, S * 0.55);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(0.5, "rgba(235,244,255,0.95)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    sctx.globalCompositeOperation = "source-over";
    sctx.fillStyle = sheen;
    sctx.fillRect(0, 0, S, S);
    sctx.globalCompositeOperation = "destination-in";
    sctx.drawImage(textures.face, 0, 0);

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = Math.sin(sweepP * Math.PI) * 0.24;
    ctx.drawImage(sCanvas, -size / 2, -size / 2, size, size);
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();

  // Keep reference to cosSpin/sinSpin unused warning clean if linted
  void cosSpin;
  void sinSpin;
}

// Two strides followed by a wind-up, release and follow-through.
// Each cel is a distinct full-body pose, with the eyes registered at x=.54.
export function playIntro(canvas, atlas, title, finish) {
  const ctx = canvas.getContext("2d", { alpha: false });
  if (!ctx) {
    finish();
    return;
  }
  // Pre-bake photorealistic forged steel PBR texture once at startup (~35ms)
  const textures = bakeShurikenTexture(title);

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
    if (t >= 4.72) {
      finish();
      return;
    }
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, w, h);
    const light = ease(t, 0, 0.65) * (1 - ease(t, 4.08, 4.62));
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
    if (t >= 1.42) weapon(ctx, t, w, h, textures);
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
