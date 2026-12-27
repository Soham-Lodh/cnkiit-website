"use client";
import { useEffect, useState } from "react";

// Only cover a genuinely slow first paint. Dismiss on image readiness or input.
export default function SiteIntro() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const hero = document.querySelector(".landscape img:first-child");
    if (!hero || hero.complete || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctrl = new AbortController();
    const delay = setTimeout(() => {
      if (!hero.complete) setShow(true);
    }, 420);
    const close = () => {
      clearTimeout(delay);
      setShow(false);
      ctrl.abort();
    };
    const stop = setTimeout(close, 1600);
    for (const type of ["load", "error"])
      hero.addEventListener(type, close, { signal: ctrl.signal });
    for (const type of ["keydown", "pointerdown", "scroll"])
      window.addEventListener(type, close, { signal: ctrl.signal, passive: true });
    return () => {
      ctrl.abort();
      clearTimeout(delay);
      clearTimeout(stop);
    };
  }, []);
  if (!show) return null;
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloaderInner">
        <div className="preSigil">
          <span>忍</span>
        </div>
        <p className="preName">
          <strong>Coding Ninjas</strong>
          <span>KIIT Chapter</span>
        </p>
        <div className="preBar">
          <i />
        </div>
        <p className="preMeta">
          <span>Bhubaneswar, IN</span>
          <span>Entering the dojo</span>
        </p>
      </div>
    </div>
  );
}
