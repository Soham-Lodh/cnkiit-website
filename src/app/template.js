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
          target.animate?.(
            [
              { opacity: 0, transform: "translateY(26px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 700, easing: "cubic-bezier(.2,.78,.22,1)" },
          );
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
