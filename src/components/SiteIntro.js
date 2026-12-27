"use client";
import { useEffect, useState } from "react";
import Ninja from "./Ninja";
import { brand } from "@/content/site";

function Grip() {
  return (
    <div className="grip">
      <i />
      <i />
      <i />
    </div>
  );
}
const key = "cn-entrance-v2";
// Decide before the browser paints. The cover expires independently of hydration.
const prime = `(() => {
  if (location.pathname !== "/" || location.hash || scrollY ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try { if (sessionStorage.getItem("${key}")) return; } catch {}
  document.currentScript.dataset.start = performance.now();
})();`;

export default function SiteIntro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || location.pathname !== "/" || location.hash || scrollY) return;
    const start = document.getElementById("introGate")?.dataset.start;
    if (!start || performance.now() - Number(start) > 850) return;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    const ctrl = new AbortController();
    // Defer the session marker until the animation actually starts (including Strict Mode).
    const frame = requestAnimationFrame(() => {
      if (scrollY) return;
      try {
        sessionStorage.setItem(key, "1");
      } catch {}
      setShow(true);
    });
    const finish = () => {
      cancelAnimationFrame(frame);
      setShow(false);
      ctrl.abort();
    };
    const timer = setTimeout(finish, 4200);
    for (const type of ["pointerdown", "keydown", "scroll", "wheel", "touchstart", "pagehide"])
      window.addEventListener(type, finish, { signal: ctrl.signal, passive: true });
    motion.addEventListener("change", finish, { signal: ctrl.signal });
    return () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      ctrl.abort();
    };
  }, []);
  if (!show)
    return (
      <>
        <script
          id="introGate"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: prime }}
        />
        <div className="introCover" aria-hidden="true" />
      </>
    );
  return (
    <div className="entrance" aria-hidden="true">
      <div className="horizon" />
      <div className="runner running">
        <Ninja />
      </div>
      <div className="flight">
        <div className="chucks">
          <Grip />
          <div className="linksChain">
            {Array.from({ length: 9 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <Grip />
        </div>
        <div className="introMark">
          <strong>{brand.name}</strong> <span>{brand.chapter}</span>
        </div>
      </div>
    </div>
  );
}
