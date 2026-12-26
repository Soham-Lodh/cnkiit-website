"use client";
import { useEffect, useRef } from "react";

export default function Template({ children }) {
  const root = useRef(null);
  useEffect(() => {
    if (!window.IntersectionObserver || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.classList.add("revealed");
          observer.unobserve(target);
        });
      },
      { rootMargin: "0px 0px -4% 0px" },
    );
    root.current.querySelectorAll("[data-reveal]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <div ref={root}>{children}</div>;
}
