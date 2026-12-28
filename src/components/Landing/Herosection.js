"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { brand } from "@/content/site";
import Wordmark from "../chapter/Wordmark";
import { mountReveal } from "./reveal";

export default function HeroSection() {
  const track = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => mountReveal(track.current, setVisible), []);
  return (
    <section className="revealTrack" ref={track} aria-labelledby="site-title">
      <div className="hero" data-active={visible}>
        <h1 id="site-title">
          <span className="sr">{brand.name} </span>
          <Wordmark />
          <small>{brand.chapter}</small>
        </h1>
        <div className="landscape">
          <Image
            src={brand.backdrop}
            alt=""
            priority
            unoptimized
            fetchPriority="high"
            fill
            sizes="(max-width: 760px) 100vw, 70vw"
          />
          <Image
            className="hiddenNinja"
            unoptimized
            src={brand.ninja}
            alt=""
            loading="eager"
            fetchPriority="low"
            fill
            sizes="(max-width: 760px) 100vw, 70vw"
          />
          <canvas aria-hidden="true" />
        </div>
        <div className="embers" aria-hidden="true">
          {Array.from({ length: 46 }, (_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 67) % 101) + "%",
                bottom: ((i * 41) % 47) + "%",
                animationDelay: -((i % 11) * 1.35) + "s",
                animationDuration: 5 + (i % 7) + "s",
              }}
            />
          ))}
        </div>
        <i className="brushCursor" aria-hidden="true" />
      </div>
    </section>
  );
}
