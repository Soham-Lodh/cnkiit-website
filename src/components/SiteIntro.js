"use client";
import { useEffect, useState, useRef } from "react";
import { brand, fullName } from "@/content/site";

// Decide before the browser paints. The cover expires independently of hydration.
const prime = `(() => {
  if (location.pathname !== "/" || location.hash ||
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const gate = document.currentScript;
  gate.dataset.start = performance.now();
  gate.runner = new Image();
  gate.runner.src = ${JSON.stringify(brand.stride)};
  const early = new AbortController();
  const skip = () => { delete gate.dataset.start; early.abort() };
  for (const type of ["pointerdown", "keydown", "wheel", "touchstart"])
    window.addEventListener(type,skip,{passive:true,signal:early.signal});
  setTimeout(skip,1900);
})();`;

export default function SiteIntro() {
  const [show, setShow] = useState(null);
  const surface = useRef(null);
  useEffect(() => {
    if (!show) return;
    let stop;
    let cancelled = false;
    // Load the heavy animation code only when the intro actually plays.
    import("./shuriken")
      .then(({ playIntro }) => {
        if (!cancelled) stop = playIntro(surface.current, show.image, fullName, brand.steel, show.finish);
      })
      .catch(() => show.finish());
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [show]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || location.pathname !== "/" || location.hash) return;
    const start = document.getElementById("introGate")?.dataset.start;
    if (!start || performance.now() - Number(start) > 1800) return;

    const ctrl = new AbortController();
    const gate = document.getElementById("introGate");
    const finish = () => {
      delete gate.dataset.start;
      setShow(null);
      ctrl.abort();
    };
    const image = gate.runner;
    if (!image) return;
    image
      .decode()
      .then(() => {
        if (ctrl.signal.aborted || performance.now() - Number(start) > 1800) return;

        setShow({ image, finish });
      })
      .catch(() => {
        if (!ctrl.signal.aborted) finish();
      });
    const timer = setTimeout(finish, 7400);
    for (const type of [
      "pointerdown",
      "keydown",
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
