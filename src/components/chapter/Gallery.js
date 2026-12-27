"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useRef, useEffect, useState } from "react";
import Media from "./Media";
import { useCycle } from "../useCycle";

import { shots } from "@/content/site";

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [ref, api] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const root = useRef(null);
  const cycle = useCycle(root, () => api.scrollNext(), Boolean(api) && shots.length > 1);
  useEffect(() => {
    if (!api) return;
    const select = () => setIndex(api.selectedScrollSnap());
    api.on("select", select);
    return () => {
      api.off("select", select);
    };
  }, [api]);
  return (
    <div
      ref={root}
      className="gallery"
      data-reveal="right"
      role="region"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") api?.scrollPrev();
        if (e.key === "ArrowRight") api?.scrollNext();
      }}
      aria-label="Chapter photos"
      aria-roledescription="carousel"
    >
      <div ref={ref} className="viewport">
        <div className="strip">
          {shots.map(([src, alt], i) => (
            <div key={src} aria-hidden={index !== i}>
              <Media src={src} fill alt={alt} sizes="(max-width: 760px) 90vw, 44vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <span className="micro" aria-live={cycle.reduced ? "polite" : "off"}>
          0{index + 1} / 0{shots.length}
        </span>

        <span className="frameIndex" aria-hidden="true">
          {shots.map(([src], i) => (
            <i key={src} className={index === i ? "current" : ""} />
          ))}
        </span>
      </div>
    </div>
  );
}
