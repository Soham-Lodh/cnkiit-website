"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, ArrowRight, ArrowLeft } from "lucide-react";
import { Label, LoadingMark } from "../chapter/Brand";

const slides = [
  {
    title: ["Coding", "Ninjas"],
    label: "KIIT Chapter",
    art: "/shinobi.webp",
    description:
      "A student-led community of developers, designers, and problem solvers at KIIT, Bhubaneswar.",
    action: ["Explore events", "/events"],
    secondary: ["About us", "/about"],
  },
  {
    title: ["Chapter", "Events"],
    label: "Contests & workshops",
    art: "/slide3.jpg",
    description:
      "Race the clock on Codeforces, explore cloud computing, or take on a 21-day tech challenge.",
    action: ["Explore events", "/events"],
    secondary: ["See Metron", "/events/metron"],
  },
  {
    title: ["Our", "Ninjas"],
    label: "Meet the team",
    art: "/slide1.jpg",
    description:
      "Meet the students who write the code, shape the visuals, and run our events across campus.",
    action: ["Meet the team", "/members"],
    secondary: ["Join us", "/join"],
  },
];

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [ready, setReady] = useState(false);
  const start = useRef(null);
  const move = (step) => setIndex((i) => (i + step + slides.length) % slides.length);
  const slide = slides[index];
  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="Chapter highlights"
      onTouchStart={(e) => {
        start.current = e.touches.length === 1 ? e.touches[0] : null;
      }}
      onTouchEnd={(e) => {
        if (!start.current) return;
        const dx = start.current.clientX - e.changedTouches[0].clientX;
        const dy = start.current.clientY - e.changedTouches[0].clientY;
        if (Math.abs(dx) > Math.max(55, Math.abs(dy) * 1.5)) move(Math.sign(dx));
        start.current = null;
      }}
    >
      <div className="stage" aria-hidden="true">
        <div className={index === 0 ? "art" : "art photo"} key={slide.art}>
          <Image
            src={slide.art}
            alt=""
            fill
            priority
            sizes="100vw"
            unoptimized={index === 0}
            onLoad={() => setReady(true)}
            onError={() => setReady(true)}
          />
        </div>
        {index === 0 && (
          <div className="embers">
            {Array.from({ length: 24 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: 32 + ((i * 17) % 66) + "%",
                  bottom: 6 + ((i * 11) % 55) + "%",
                  animationDelay: -(i * 0.37) + "s",
                  animationDuration: 4 + (i % 5) + "s",
                }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="wrap heroInner">
        <div aria-live="polite" aria-atomic="true">
          <div className="heroCopy" key={index}>
            <Label>{slide.label}</Label>
            <h1>
              {slide.title.map((word) => (
                <span key={word}>
                  <b>{word}</b>{" "}
                </span>
              ))}
            </h1>
            <p className="intro">{slide.description}</p>
            <div className="actions">
              <Link href={slide.action[1]} className="btn primary">
                {slide.action[0]} <ArrowRight />
              </Link>
              <Link href={slide.secondary[1]} className="btn">
                {slide.secondary[0]} <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
        <div className="heroBase">
          <a href="#chapter" className="scrollLink">
            <ArrowDown size={17} /> Scroll <span>to explore</span>
          </a>
          <div className="controls">
            <div className="position">
              <strong>0{index + 1}</strong>
              <span>
                <i style={{ transform: "translateX(" + index * 100 + "%)" }} />
              </span>
              0{slides.length}
            </div>
            <button className="circle" aria-label="Previous highlight" onClick={() => move(-1)}>
              <ArrowLeft />
            </button>
            <button className="circle" aria-label="Next highlight" onClick={() => move(1)}>
              <ArrowRight />
            </button>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className={"curtain" + (ready ? " ready" : "")}>
        <LoadingMark />
      </div>
    </section>
  );
}
