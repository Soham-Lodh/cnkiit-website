"use client";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// One observer serves all pending images, even for very long albums.
let observer;
function Shimmer() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries)
        entry.target.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
    });
    observer.observe(el);
    return () => observer.unobserve(el);
  }, []);
  return <span ref={ref} aria-hidden="true" className="shimmer imageLoading" />;
}

// Reserve the final frame from the first paint. The placeholder leaves only
// when Next has decoded this specific image, even after a slide change.
export default function Media({ src, alt, ...props }) {
  const [done, setDone] = useState(null);
  const [broken, setBroken] = useState(null);
  if (!src || broken === src)
    return <span className="missingPhoto">{alt || "Image unavailable"}</span>;
  return (
    <>
      {done !== src && <Shimmer />}
      <Image
        {...props}
        src={src}
        alt={alt}
        className={done === src ? "loadedImage" : "waitingImage"}
        unoptimized={/^https?:/.test(src) || src.endsWith(".webp")}
        onLoad={() => setDone(src)}
        onError={() => setBroken(src)}
      />
    </>
  );
}
