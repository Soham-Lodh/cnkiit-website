"use client";
import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

const shots = [
  ["/slide2.jpg", "Chapter members gathered around a laptop"],
  ["/slide3.jpg", "A mentor helping a student during a workshop"],
  ["/slide1.jpg", "Chapter volunteers in a KIIT classroom"],
  ["/event1.jpg", "Students posing for a group photo on campus"],
];

export default function Gallery() {
  const [index, setIndex] = useState(0);
  const [ref, api] = useEmblaCarousel({
    loop: true,
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  useEffect(() => {
    if (!api) return;
    const select = () => setIndex(api.selectedScrollSnap());
    api.on("select", select);
    return () => {
      api.off("select", select);
    };
  }, [api]);
  return (
    <div className="gallery" role="region" aria-label="Chapter photos" aria-roledescription="carousel">
      <div ref={ref} className="viewport">
        <div className="strip">
          {shots.map(([src, alt], i) => (
            <div key={src} aria-hidden={index !== i}>
              <Image src={src} fill alt={alt} sizes="(max-width: 760px) 90vw, 44vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="controls">
        <span className="micro" aria-live="polite">
          0{index + 1} / 0{shots.length}
        </span>
        <button className="circle" aria-label="Previous photo" onClick={() => api?.scrollPrev()}>
          <ArrowLeft />
        </button>
        <button className="circle" aria-label="Next photo" onClick={() => api?.scrollNext()}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}
