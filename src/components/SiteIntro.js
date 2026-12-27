"use client";
import { useEffect, useState } from "react";

const KEY = "cn-intro-v1";

// First visit in a session gets a short branded entry. It never blocks input,
// never traps focus and never hides the page below from assistive tech.
export default function SiteIntro() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    let seen = false;
    try {
      seen = Boolean(sessionStorage.getItem(KEY));
      sessionStorage.setItem(KEY, "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShow(false);
      return;
    }
    const timer = setTimeout(() => setShow(false), 1950);
    return () => clearTimeout(timer);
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
