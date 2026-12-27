"use client";
import { useEffect } from "react";

// One delegated pointer listener follows the cursor over ".spot" cards and
// feeds a soft light position to CSS. Desktop pointers only; off for reduced motion.
export default function SiteFx() {
  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let active = null,
      frame = 0,
      x = 0,
      y = 0;
    const paint = () => {
      frame = 0;
      if (!active) return;
      const rect = active.getBoundingClientRect();
      active.style.setProperty("--mx", x - rect.left + "px");
      active.style.setProperty("--my", y - rect.top + "px");
    };
    const move = (event) => {
      if (!fine.matches || event.pointerType !== "mouse") return;
      const target = event.target instanceof Element ? event.target.closest(".spot") : null;
      if (target !== active) {
        active?.classList.remove("spot-on");
        active = target;
        active?.classList.add("spot-on");
      }
      if (!active) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const leave = () => {
      active?.classList.remove("spot-on");
      active = null;
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
