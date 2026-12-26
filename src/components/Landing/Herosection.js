"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Scan, Globe2 } from "lucide-react";
import { brand } from "@/content/site";
import { LoadingMark } from "../chapter/Brand";
import Wordmark from "../chapter/Wordmark";
import { mountReveal } from "./reveal";

function CampusTime() {
  const time = useRef(null);
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      timeStyle: "medium",
    });
    const tick = () => {
      time.current.textContent = clock.format(new Date());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="campus">
      <Globe2 size={16} />
      {brand.location.split(",")[0]} <time ref={time} /> IST
    </span>
  );
}

export default function HeroSection() {
  const track = useRef(null);
  const [ready, setReady] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => mountReveal(track.current, setOpen), []);
  function toggle() {
    const el = track.current;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({
      top: top + (open ? 0 : el.offsetHeight - el.firstElementChild.offsetHeight),
    });
  }
  return (
    <section className="revealTrack" ref={track} aria-labelledby="site-title">
      <div className="hero">
        <h1 id="site-title">
          <span className="sr">{brand.name} </span>
          <small>{brand.chapter}</small>
          <Wordmark />
        </h1>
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
        <div className="heroTools wrap">
          <div className="readout">
            <CampusTime />
            <button type="button" onClick={toggle} className="brushHint">
              <Scan size={18} />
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
          </div>
          <a href="#chapter" aria-label="Scroll to chapter" className="scrollLink">
            <ArrowDown size={20} />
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
