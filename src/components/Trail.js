"use client";
import { useEffect, useRef } from "react";

// A short blade of light, a second fine edge and a bounded shower of sparks.
// Render three paths only while the pointer has left visible ink.
export default function Trail() {
  const ref = useRef(null);
  useEffect(() => {
    const enabled = matchMedia(
      "(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference)",
    );
    const [blade, edge, embers] = ref.current.querySelectorAll("path");
    let stroke = [],
      sparks = [],
      frame = 0;
    const point = (x, y) => x.toFixed(1) + " " + y.toFixed(1);
    function paint(now) {
      frame = 0;
      stroke = stroke.filter((v) => now - v.t < 245);
      sparks = sparks.filter((v) => now - v.t < 435);
      const left = [],
        right = [],
        wire = [];
      for (let i = 0; i < stroke.length; i++) {
        const p = stroke[i],
          a = stroke[i - 1] || p,
          b = stroke[i + 1] || p;
        const angle = Math.atan2(b.y - a.y, b.x - a.x);
        const life = 1 - Math.max(0, now - p.t) / 245;
        const w = (1 + p.power * 4) * life * Math.sin((Math.PI * (i + 0.5)) / stroke.length);
        const x = Math.sin(angle) * w,
          y = Math.cos(angle) * w;
        left.push(point(p.x - x, p.y + y));
        right.push(point(p.x + x, p.y - y));
        wire.push(point(p.x - x * 1.8, p.y + y * 1.8));
      }
      blade.setAttribute(
        "d",
        left.length > 1 ? "M" + left.concat(right.reverse()).join("L") + "Z" : "",
      );
      edge.setAttribute("d", wire.length > 1 ? "M" + wire.join("L") : "");
      embers.setAttribute(
        "d",
        sparks
          .map((p) => {
            const age = Math.max(0, now - p.t) / 435,
              r = 1 - age;
            const x = p.x + p.vx * age,
              y = p.y + p.vy * age + 22 * age * age;
            return (
              "M" +
              point(x, y) +
              "l" +
              point(-p.vx * r * 0.21, -p.vy * r * 0.21) +
              "l" +
              point(1.4 * r, 1.4 * r) +
              "Z"
            );
          })
          .join(""),
      );
      if (stroke.length || sparks.length) frame = requestAnimationFrame(paint);
    }
    function clear() {
      stroke = [];
      sparks = [];
      cancelAnimationFrame(frame);
      frame = 0;
      for (const path of [blade, edge, embers]) path.removeAttribute("d");
    }
    function move(e) {
      if (
        !enabled.matches ||
        e.pointerType !== "mouse" ||
        e.target.closest("input,textarea,select,dialog") ||
        document.querySelector(".entrance")
      )
        return clear();
      const t = performance.now(),
        x = e.clientX,
        y = e.clientY;
      if (t - stroke.at(-1)?.t > 110) stroke = [];
      const prev = stroke.at(-1),
        dx = x - (prev?.x ?? x),
        dy = y - (prev?.y ?? y),
        speed = Math.hypot(dx, dy);
      const power = Math.min(1, speed / 28);
      stroke.push({ t, x, y, power });
      if (stroke.length > 36) stroke.shift();
      if (speed > 5 && sparks.length < 42) {
        const dir = Math.atan2(-dy, -dx) + Math.random() * 2 - 1;
        sparks.push({
          t,
          x,
          y,
          vx: Math.cos(dir) * power * 54,
          vy: Math.sin(dir) * power * 48 - 32,
        });
      }
      if (!frame) frame = requestAnimationFrame(paint);
    }
    const controller = new AbortController(),
      options = { signal: controller.signal, passive: true };
    window.addEventListener("pointermove", move, options);
    document.addEventListener("pointerleave", clear, options);
    document.addEventListener("visibilitychange", clear, options);
    enabled.addEventListener("change", clear, options);
    return () => {
      controller.abort();
      clear();
    };
  }, []);
  return (
    <svg ref={ref} className="cursorTrail" aria-hidden="true">
      <path fill="#ff5b19" />
      <path stroke="#ffdd9b" strokeWidth="1.1" fill="none" />
      <path fill="#ffac54" />
    </svg>
  );
}
