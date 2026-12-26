"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Rotate3D,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import { Label } from "../chapter/Brand";
import { sculpture } from "./sculpture";
import { currentYear, rosters } from "@/content/site";

const teams = rosters[currentYear].slice(1);
const numeral = (n) => String(n).padStart(2, "0");

export default function DomainExplorer() {
  const [index, select] = useState(0);
  const screen = useRef(null),
    scene = useRef(null);
  const team = teams[index];
  const [twist, setTwist] = useState(0),
    [size, setSize] = useState(1);
  useEffect(() => {
    if (!screen.current) return;
    const view = sculpture(screen.current);
    scene.current = view;
    return () => view.dispose();
  }, []);
  useEffect(() => {
    if (team) scene.current.set(team.icon);
  }, [team]);
  useEffect(() => scene.current?.adjust(twist, size), [twist, size]);
  if (!team) return null;
  function change(step) {
    select((i) => (i + step + teams.length) % teams.length);
  }
  return (
    <section
      className="explorer"
      aria-label="Explore domains"
      onKeyDown={(e) => {
        if (e.target.tagName === "INPUT") return;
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
          <div className="instruments">
            <span>
              <Rotate3D size={16} /> Drag to rotate
            </span>
            <details>
              <summary>
                <SlidersHorizontal size={15} /> Tune particles
              </summary>
              <div className="adjustments">
                <label>
                  Twist <span>{twist.toFixed(1)}</span>
                  <input
                    type="range"
                    min="-5"
                    max="5"
                    step="0.1"
                    value={twist}
                    aria-label="Twist"
                    onChange={(e) => setTwist(e.target.valueAsNumber)}
                  />
                </label>
                <label>
                  Size <span>{size.toFixed(1)}</span>
                  <input
                    type="range"
                    min="0.4"
                    max="2.5"
                    step="0.1"
                    value={size}
                    aria-label="Size"
                    onChange={(e) => setSize(e.target.valueAsNumber)}
                  />
                </label>
                <button
                  type="button"
                  aria-label="Reset particles"
                  onClick={() => {
                    setTwist(0);
                    setSize(1);
                  }}
                >
                  <RotateCcw size={18} />
                </button>
              </div>
            </details>
          </div>
        </div>
        <div className="selection">
          <Label>
            Domains &nbsp; {numeral(index + 1)} / {numeral(teams.length)}
          </Label>
          <div aria-live="polite" aria-atomic="true">
            <div className="selectedTeam" key={team.title}>
              <h2>{team.title}</h2>
              <p className="intro">{team.description}</p>
              <Link className="textLink" href={"/members?domain=" + encodeURIComponent(team.title)}>
                Meet the team ({team.members.length}) <ArrowUpRight />
              </Link>
            </div>
          </div>
          <div className="controls">
            <button className="circle" aria-label="Previous domain" onClick={() => change(-1)}>
              <ArrowLeft />
            </button>
            <button className="circle" aria-label="Next domain" onClick={() => change(1)}>
              <ArrowRight />
            </button>
            <div className="indexes">
              {teams.map(({ title }, i) => (
                <button
                  key={title}
                  title={title}
                  aria-label={title}
                  aria-pressed={index === i}
                  onClick={() => select(i)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
