"use client";
import { useEffect, useState, useRef } from "react";
import { brand, fullName } from "@/content/site";
import { playIntro } from "./shuriken";

const key = "cn-star-v1";
// Decide before the browser paints. The cover expires independently of hydration.
const prime = `(() => {
  if (location.pathname !== "/" || location.hash || scrollY ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  try { if (sessionStorage.getItem("${key}")) return; } catch {}
  const gate = document.currentScript;
  gate.dataset.start = performance.now();
  gate.runner = new Image();
  gate.runner.src = ${JSON.stringify(brand.stride)};
  const early = new AbortController();
  const skip = () => { delete gate.dataset.start; early.abort() };
  for (const type of ["pointerdown", "keydown", "wheel", "scroll"])
    window.addEventListener(type,skip,{passive:true,signal:early.signal});
  setTimeout(skip,1900);
})();`;

export default function SiteIntro() {
  const [show, setShow] = useState(null);
  const surface = useRef(null);
  useEffect(() => {
    if (show) return playIntro(surface.current, show.image, fullName, show.finish);
  }, [show]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || location.pathname !== "/" || location.hash || scrollY) return;
    const start = document.getElementById("introGate")?.dataset.start;
    if (!start || performance.now() - Number(start) > 1800) return;
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {}
    const ctrl = new AbortController();
    const finish = () => {
      setShow(null);
      ctrl.abort();
    };
    const image = document.getElementById("introGate").runner;
    if (!image) return;
    image
      .decode()
      .then(() => {
        if (ctrl.signal.aborted || scrollY || performance.now() - Number(start) > 1800) return;
        try {
          sessionStorage.setItem(key, "1");
        } catch {}
        setShow({ image, finish });
      })
      .catch(finish);
    const timer = setTimeout(finish, 7400);
    for (const type of [
      "pointerdown",
      "keydown",
      "scroll",
      "wheel",
      "touchstart",
      "pagehide",
      "visibilitychange",
    ])
      window.addEventListener(type, finish, { signal: ctrl.signal, passive: true });
    motion.addEventListener("change", finish, { signal: ctrl.signal });
    return () => {
      clearTimeout(timer);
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
      <canvas ref={surface} className="introMark">
        {fullName}
      </canvas>
    </div>
  );
}
