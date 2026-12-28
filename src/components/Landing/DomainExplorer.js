"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ChapterLink";
import { Label } from "../chapter/Brand";
import DomainIcon from "../chapter/DomainIcon";
import { sculpture } from "./sculpture";
import { pages, copy, domains as teams } from "@/content/site";
import { useCycle } from "../useCycle";

const numeral = (n) => String(n).padStart(2, "0");

export default function DomainExplorer() {
  const [index, select] = useState(0);
  const screen = useRef(null),
    scene = useRef(null);
  const team = teams[index];
  const root = useRef(null),
    start = useRef(null);
  const cycle = useCycle(root, () => change(1), teams.length > 1);
  const [armed, setArmed] = useState(false);
  // Building the particle emblem reads pixels back from a canvas. Wait until
  // the explorer is near the viewport so the first load stays light.
  useEffect(() => {
    const node = root.current;
    if (!node || armed) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setArmed(true);
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [armed]);
  useEffect(() => {
    if (!armed || !screen.current) return;
    const view = sculpture(screen.current);
    scene.current = view;
    return () => {
      view.dispose();
      scene.current = null;
    };
  }, [armed]);
  useEffect(() => {
    if (armed && team) scene.current?.set(team.icon);
  }, [team, armed]);
  useEffect(
    () => scene.current?.enable(cycle.visible || teams.length === 1),
    [cycle.visible, armed],
  );
  if (!team) return null;
  function change(step) {
    select((i) => (i + step + teams.length) % teams.length);
  }
  return (
    <section
      className="explorer"
      id="domains"
      ref={root}
      aria-label="Explore domains"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") change(-1);
        if (e.key === "ArrowRight") change(1);
      }}
    >
      <div className="wrap explorerGrid">
        <div className="experiment">
          <div className="specimen">
            <div className="reticle" aria-hidden="true" />
            <canvas ref={screen} aria-hidden="true" />
          </div>
        </div>
        <div
          className="selection"
          onTouchStart={(e) => {
            start.current = e.touches[0];
          }}
          onTouchEnd={(e) => {
            if (!start.current) return;
            const dx = start.current.clientX - e.changedTouches[0].clientX,
              dy = start.current.clientY - e.changedTouches[0].clientY;
            if (Math.abs(dx) > Math.max(45, 1.5 * Math.abs(dy))) change(Math.sign(dx));
            start.current = null;
          }}
        >
          <Label>
            {copy.domainLabel} &nbsp; {numeral(index + 1)} / {numeral(teams.length)}
          </Label>
          <div aria-live={cycle.reduced ? "polite" : "off"} aria-atomic="true">
            <div className="selectedTeam" key={team.title}>
              <div className="domainSign">
                <DomainIcon name={team.icon} />
              </div>
              <h2>{team.title}</h2>
              <p className="intro">{team.description}</p>
              <Link
                className="textLink"
                href={pages.members.path + "?domain=" + encodeURIComponent(team.title)}
              >
                {copy.meetTeam} ({team.members.length}) <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="controls">
            <div className="indexes">
              {teams.map(({ title }, i) => (
                <button
                  key={title}
                  title={title}
                  aria-label={title}
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                >
                  <DomainIcon name={teams[i].icon} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
