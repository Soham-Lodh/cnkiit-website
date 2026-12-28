// Use the same mesh and lighting on software renderers. Keep the title live
// even when WebGL is unavailable and we use the unlettered WebP render.
export function cacheSteel(source, title) {
  const face = document.createElement("canvas");
  const size = source.width;
  face.width = face.height = size;
  const ctx = face.getContext("2d");
  ctx.drawImage(source, 0, 0);
  if (title) {
    const css = getComputedStyle(document.documentElement);
    const manrope = css.getPropertyValue("--font-manrope").trim() || '"Manrope Variable"';
    const anton = css.getPropertyValue("--font-anton").trim() || "Anton";
    const parts = title.toUpperCase().split(" ");
    ctx.save();
    ctx.scale(size / 768, size / 768);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fff0d8";
    ctx.font = "400 36px " + anton + ", Impact, sans-serif";
    ctx.fillText(parts.slice(0, 2).join(" "), 384, 369, 192);
    ctx.font = "800 21px " + manrope + ", sans-serif";
    ctx.letterSpacing = "2.6px";
    ctx.fillStyle = "#ffc075";
    ctx.fillText(parts.slice(2).join(" "), 385, 408, 170);
    ctx.restore();
  }
  const pass = document.createElement("canvas");
  pass.width = pass.height = size;
  const light = pass.getContext("2d");
  return (ctx, width, spin, pitch, yaw, t) => {
    const half = width / 2;
    ctx.scale(Math.cos(yaw), Math.cos(pitch));
    ctx.rotate(spin);
    // Move a strip reflection across the face during the reading window.
    if (t > 2.1 && t < 3.9) {
      const x = (((t - 2.1) / 1.8) * 2 - 0.5) * size;
      const reflection = light.createLinearGradient(x - size * 0.29, 0, x, size * 0.15);
      reflection.addColorStop(0, "#fff0");
      reflection.addColorStop(0.5, "#ffebcf47");
      reflection.addColorStop(1, "#fff0");
      light.globalCompositeOperation = "copy";
      light.drawImage(face, 0, 0);
      light.globalCompositeOperation = "source-atop";
      light.fillStyle = reflection;
      light.fillRect(0, 0, size, size);
      ctx.drawImage(pass, -half, -half, width, width);
    } else {
      ctx.drawImage(face, -half, -half, width, width);
    }
  };
}
