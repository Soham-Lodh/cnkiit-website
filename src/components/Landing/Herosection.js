"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Scan, Globe2 } from "lucide-react";
import { brand, copy, pages } from "@/content/site";
import ShinyButton from "@/components/ui/ShinyButton";
import { TacticalButton } from "@/components/ui/Buttons";

import Wordmark from "../chapter/Wordmark";
import { mountReveal } from "./reveal";

function CampusTime({ visible }) {
  const time = useRef(null);
  useEffect(() => {
    if (!visible) return;
    const clock = new Intl.DateTimeFormat("en-GB", {
      timeZone: brand.timeZone,
      timeStyle: "medium",
    });
    const tick = () => {
      if (time.current) time.current.textContent = clock.format(new Date());
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [visible]);
  return (
    <span className="campus">
      <Globe2 size={15} />
      {brand.location.split(",")[0]} <time ref={time} /> {brand.timeLabel}
    </span>
  );
}

export default function HeroSection() {
  const track = useRef(null);
  const [visible, setVisible] = useState(false),
    [open, setOpen] = useState(false);
  useEffect(() => mountReveal(track.current, setOpen, setVisible), []);
  function toggle() {
    const el = track.current;
    const top = window.scrollY + el.getBoundingClientRect().top;
    window.scrollTo({
      top: top + (open ? 0 : el.offsetHeight - el.firstElementChild.offsetHeight),
    });
  }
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
        <div className="heroTools wrap">
          <div className="readout">
            <CampusTime visible={visible} />
            <TacticalButton onClick={toggle} className="brushHint">
              <Scan size={16} />
              {open ? (
                "Show title"
              ) : (
                <>
                  <span className="mouseHint">Move to reveal</span>
                  <span className="touchHint">Drag to reveal</span>
                  <span className="stillHint">Reveal ninja</span>
                </>
              )}
            </TacticalButton>
          </div>

          <ShinyButton
            href={pages.events.path}
            label={copy.explore}
            icon={<ArrowUpRight />}
            cornerRadius={14}
            fillColor="#090807"
            accentColor="#ff5f00"
            accentSoftColor="#ffa266"
          />
        </div>
      </div>
    </section>
  );
}
