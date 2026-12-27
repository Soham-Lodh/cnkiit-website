"use client";
import { useRef, useState } from "react";
import { copy } from "@/content/site";
import DomainIcon from "@/components/chapter/DomainIcon";
import { useCycle } from "@/components/useCycle";
import { Jacket, volume, binding } from "./Jacket";

export default function DomainShelf({ year, teams, disabled, open }) {
  const [active, select] = useState(0);
  const frame = useRef(null),
    drag = useRef(null),
    swiped = useRef(false);
  const count = teams.length;
  const cycle = useCycle(
    frame,
    () => {
      // Keep keyboard focus on a book while its reader is being requested.
      if (!frame.current?.matches(":has(.volume:focus-visible)")) select((i) => (i + 1) % count);
    },
    !disabled && count > 1,
  );
  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    swiped.current = false;
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  }
  function move(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!swiped.current && Math.abs(dx) > Math.max(8, Math.abs(e.clientY - d.y))) {
      swiped.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (swiped.current)
      e.currentTarget.style.setProperty("--pull", Math.max(-100, Math.min(100, dx * 0.55)) + "px");
  }
  function end(e) {
    const d = drag.current;
    if (d?.id !== e.pointerId) return;
    drag.current = null;
    e.currentTarget.style.removeProperty("--pull");
    const dx = d.x - e.clientX;
    if (e.type === "pointerup" && swiped.current && Math.abs(dx) > 34)
      select((i) => (i + Math.sign(dx) + count) % count);
  }
  function navigate(e, i) {
    const next = {
      ArrowRight: (i + 1) % count,
      ArrowLeft: (i + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[e.key];
    if (!Number.isInteger(next)) return;
    e.preventDefault();
    select(next);
    frame.current.querySelectorAll(".volume")[next].focus({ preventScroll: true });
  }
  return (
    <section className="domainShelf" id="domains">
      <div className="shelfTitle">
        <h2>{copy.domains}</h2>
      </div>
      <div
        ref={frame}
        className="shelf"
        aria-label={"Domain books for " + year}
        role="group"
        onPointerDown={start}
        onPointerMove={move}
        onPointerUp={end}
        onPointerCancel={end}
      >
        <div className="shelfRow" style={{ "--index": active, "--others": Math.max(count - 1, 0) }}>
          {teams.map((team, i) => (
            <button
              key={team.title}
              type="button"
              className={"volume" + (i === active ? " featured" : "")}
              style={binding(i)}
              aria-label={team.title}
              aria-pressed={i === active}
              aria-haspopup={i === active ? "dialog" : undefined}
              onKeyDown={(e) => navigate(e, i)}
              onFocus={(e) => {
                if (e.currentTarget.matches(":focus-visible")) select(i);
              }}
              onClick={(e) => {
                if (e.detail && swiped.current) return;
                if (i === active) open(e.currentTarget, i);
                else select(i);
              }}
            >
              <span className="binding">
                <span className="spine" aria-hidden="true">
                  <small>{volume(i)}</small>
                  <span>{team.title}</span>
                  <DomainIcon name={team.icon} />
                </span>
                <Jacket team={team} book={i} year={year} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
