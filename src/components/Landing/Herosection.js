"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { brand } from "@/content/site";
import { LoadingMark } from "../chapter/Brand";
import { mountReveal } from "./reveal";

export default function HeroSection() {
  const track = useRef(null);
  const [ready, setReady] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => mountReveal(track.current, setOpen), []);
  function toggle() {
    const el = track.current;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({ top: top + (open ? 0 : el.offsetHeight - el.firstElementChild.offsetHeight) });
  }
  return (
    <section className="revealTrack" ref={track} aria-labelledby="site-title">
      <div className="hero">
        <div className="landscape">
          <Image
            src={brand.backdrop}
            alt=""
            priority
            unoptimized
            fill
            onLoad={() => setReady(true)}
            onError={() => setReady(true)}
          />
          <Image className="hiddenNinja" src={brand.ninja} alt="" priority unoptimized fill />
        </div>
        <h1 id="site-title">
          <span>{brand.name}</span> <small>{brand.chapter}</small>
        </h1>
        <canvas aria-hidden="true" />
        <i className="brushCursor" aria-hidden="true" />
        <div className="heroTools wrap">
          <button type="button" onClick={toggle} className="brushHint">
            <i aria-hidden="true" />
            {open ? (
              "Show title"
            ) : (
              <>
                <span className="mouseHint">Move to reveal</span>
                <span className="touchHint">Drag to reveal</span>
                <span className="stillHint">Reveal ninja</span>
              </>
            )}
          </button>
          <a href="#chapter" aria-label="Scroll to chapter" className="scrollLink">
            <ArrowDown size={19} />
          </a>
          <Link className="btn" href="/events">
            Explore events <ArrowUpRight />
          </Link>
        </div>
        <div aria-hidden="true" className={"curtain" + (ready ? " ready" : "")}>
          <LoadingMark />
        </div>
      </div>
    </section>
  );
}
