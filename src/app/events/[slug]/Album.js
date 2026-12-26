"use client";
import Media from "@/components/chapter/Media";
import { Playback, useCycle } from "@/components/useCycle";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
export default function Album({ name, images }) {
  const dialog = useRef(null),
    touch = useRef(null);
  const [current, setCurrent] = useState(null);
  const step = (delta) => setCurrent((i) => (i + delta + images.length) % images.length);
  const cycle = useCycle(dialog, () => step(1), current !== null && images.length > 1);
  return (
    <>
      <div className="photos">
        {images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => {
              setCurrent(i);
              dialog.current.showModal();
            }}
            aria-label={"Open image " + (i + 1)}
          >
            <Media
              src={src}
              alt={name + " — " + (i + 1)}
              fill
              sizes="(max-width:760px) 90vw,60vw"
              priority={i === 0}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="viewer"
        aria-label={name}
        onClose={() => setCurrent(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onTouchStart={(e) => {
          touch.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          const diff = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(diff) > 60) step(Math.sign(diff));
        }}
      >
        <button className="circle" aria-label="Close image" onClick={() => dialog.current.close()}>
          <X />
        </button>
        {current !== null && (
          <Media
            key={current}
            src={images[current]}
            alt={name + " — " + (current + 1)}
            fill
            sizes="100vw"
          />
        )}
        {images.length > 1 && (
          <div className="controls">
            <button className="circle" aria-label="Previous image" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            <Playback cycle={cycle} label="album" />
            <span aria-live={cycle.paused ? "polite" : "off"}>
              {current + 1} / {images.length}
            </span>
            <button className="circle" aria-label="Next image" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
