"use client";
import { useEffect, useRef, useState } from "react";

function countUp(el) {
  const target = Number(el.dataset.count);
  if (!Number.isFinite(target) || el.dataset.done) return;
  el.dataset.done = "1";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = String(target);
    return;
  }
  const start = performance.now(),
    duration = 1400;
  const step = (now) => {
    const p = Math.min(1, (now - start) / duration),
      eased = 1 - Math.pow(1 - p, 4);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(step);
    else el.textContent = String(target);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
}

// One observer per page reveals sections as they enter, then stops watching.
// The first load never fades the whole page, so the hero can paint at once.
export default function Template({ children }) {
  const root = useRef(null);
  const [entering] = useState(() => typeof window !== "undefined" && window.__cnRouteSeen);
  useEffect(() => {
    window.__cnRouteSeen = true;
    const node = root.current;
    if (!node) return;
    const items = node.querySelectorAll(
      "[data-reveal], [data-stagger], [data-count], .ticker, .explorer",
    );
    if (!items.length) return;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          if (el.matches(".ticker,.explorer")) {
            el.classList.toggle("moving", entry.isIntersecting);
            continue;
          }
          if (!entry.isIntersecting) continue;
          el.classList.add("in");
          if (el.dataset.count !== undefined) countUp(el);
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.05 },
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={root} className={entering ? "route route-enter" : "route"}>
      {children}
    </div>
  );
}
