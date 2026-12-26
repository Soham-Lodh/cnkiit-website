"use client";
import { useEffect, useRef } from "react";

// Animate only while a pointer sample is still visible. No full-screen drawing buffer.
export default function Trail() {
  const line = useRef(null);
  useEffect(() => {
    const enabled = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    const el = line.current;
    let points = [],
      frame;
    function paint(t) {
      frame = 0;
      points = points.filter((p) => t - p.t < 195);
      if (points.length < 2) {
        el.removeAttribute("d");
        return;
      }
      const left = [],
        right = [];
      for (let i = 0; i < points.length; i++) {
        const a = points[Math.max(i - 1, 0)],
          b = points[Math.min(i + 1, points.length - 1)],
          p = points[i];
        const dir = Math.atan2(b.y - a.y, b.x - a.x);
        const w = 2.6 * (i / points.length) * (1 - Math.max(0, t - p.t) / 195);
        const x = Math.sin(dir) * w,
          y = Math.cos(dir) * w;
        left.push([p.x - x, p.y + y]);
        right.push([p.x + x, p.y - y]);
      }
      el.setAttribute("d", "M" + left.concat(right.reverse()).join("L") + "Z");
      frame = requestAnimationFrame(paint);
    }
    function clear() {
      points = [];
      cancelAnimationFrame(frame);
      frame = 0;
      el.removeAttribute("d");
    }
    function move(e) {
      if (
        !enabled.matches ||
        e.pointerType !== "mouse" ||
        e.target.closest("input,textarea,select,dialog")
      )
        return clear();
      const t = performance.now();
      if (t - points.at(-1)?.t > 150) points = [];
      points.push({ x: e.clientX, y: e.clientY, t });
      if (points.length > 45) points.shift();
      if (!frame) frame = requestAnimationFrame(paint);
    }
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", clear);
    enabled.addEventListener("change", clear);
    return () => {
      clear();
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", clear);
      enabled.removeEventListener("change", clear);
    };
  }, []);
  return (
    <svg className="cursorTrail" aria-hidden="true">
      <path ref={line} fill="currentColor" />
    </svg>
  );
}
