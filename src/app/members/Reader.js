"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Github, Instagram, Linkedin, X, PenLine } from "lucide-react";
import { email, fullName } from "@/content/site";
import { Jacket, binding, volume } from "./Jacket";
const networks = { instagram: Instagram, linkedin: Linkedin, github: Github };

function Page({ team, number, year }) {
  const person = team.members[Math.floor(number / 2)];
  const bio = number % 2 === 1;
  const subject = encodeURIComponent("Member bio — " + person.name + " · " + team.title + " · " + year);
  return (
    <div className={"paper " + (bio ? "verso" : "recto")}>
      <div className="folio">
        <span>{bio ? "In my own words" : team.title}</span>
        {year}
      </div>
      {bio ? (
        <div className="bio">
          <span aria-hidden="true" className="quoteMark">
            “
          </span>
          {person.bio?.trim() ? (
            <p>{person.bio}</p>
          ) : (
            <p className="pending">Introduction coming soon.</p>
          )}
          <span className="signature">{person.name}</span>
          <a href={"mailto:" + email + "?subject=" + subject} className="submitBio">
            <PenLine size={15} />
            Email my bio to the chapter
          </a>
        </div>
      ) : (
        <div className="sheetIdentity">
          <div className="bookPhoto">
            {person.image ? (
              <Image
                src={person.image}
                fill
                sizes="(max-width:700px) 70vw,360px"
                alt={person.name}
                priority
              />
            ) : (
              person.name[0]
            )}
          </div>
          <h3>{person.name}</h3>
          <p>{person.role}</p>
          <div className="networks">
            {Object.entries(networks).map(
              ([key, Icon]) =>
                person.social?.[key]?.startsWith("https://") && (
                  <a
                    key={key}
                    href={person.social[key]}
                    aria-label={person.name + " on " + key}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon size={18} />
                  </a>
                ),
            )}
          </div>
        </div>
      )}
      <div className="folio">
        <span>{fullName}</span>
        {volume(number)}
      </div>
    </div>
  );
}
export default function Reader({ book, member, team, year, origin, onClose }) {
  const dialog = useRef(null),
    start = useRef(null);
  const [page, setPage] = useState(2 * member),
    [from, setFrom] = useState(null),
    [single, setSingle] = useState(false),
    [opening, setOpening] = useState(true);
  const count = team.members.length * 2,
    current = Math.floor(page / 2);
  const index = single ? page : current * 2,
    step = single ? 1 : 2;
  const turning = from !== null;
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    const mq = matchMedia("(max-width:720px)");
    const resize = () => {
      setSingle(mq.matches);
      setFrom(null);
    };
    resize();
    mq.addEventListener("change", resize);
    const timer = setTimeout(() => setOpening(false), 900);
    return () => {
      clearTimeout(timer);
      mq.removeEventListener("change", resize);
      node.close();
    };
  }, []);
  useEffect(() => {
    if (!turning) return;
    const timer = setTimeout(() => setFrom(null), 550);
    return () => clearTimeout(timer);
  }, [turning, index]);
  function go(to) {
    if (to < 0 || to >= count || index === to) return;
    setOpening(false);
    setFrom(matchMedia("(prefers-reduced-motion: reduce)").matches ? null : index);
    setPage(to);
  }
  function navigate(e) {
    if (e.target.tagName === "SELECT") return;
    if (e.key === "ArrowLeft") go(index - step);
    if (e.key === "ArrowRight") go(index + step);
  }
  const forward = index > from;
  const sheet = (n) => <Page team={team} number={n} year={year} />;
  // During a turn the underside is the next portrait, with the old bio on top.
  const left = turning && forward && !single ? from : index;
  const right = turning && !forward && !single ? from + 1 : index + 1;
  return (
    <dialog
      ref={dialog}
      aria-label={team.title + " member book"}
      className="reader"
      onKeyDown={navigate}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className="bookBar">
        <h2>{team.title}</h2>
        <button className="circle" aria-label="Close book" onClick={onClose}>
          <X />
        </button>
      </div>
      <div
        className={"spread" + (opening ? " opening" : "")}
        style={{
          ...binding(book),
          "--origin-x": origin ? origin.x + "px" : "50vw",
          "--origin-y": origin ? origin.y + "px" : "65vh",
        }}
        onTouchStart={(e) => {
          start.current = e.touches[0];
        }}
        onTouchEnd={(e) => {
          if (!start.current) return;
          const dx = start.current.clientX - e.changedTouches[0].clientX,
            dy = start.current.clientY - e.changedTouches[0].clientY;
          if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) go(index + step * Math.sign(dx));
          start.current = null;
        }}
      >
        {sheet(left)}
        {!single && sheet(right)}
        {opening && (
          <div className="bookCover" aria-hidden="true">
            <Jacket year={year} team={team} book={book} />
          </div>
        )}
        {turning && (
          <div
            key={index}
            className={"leaf " + (forward ? "forward" : "backward")}
            inert
            aria-hidden="true"
          >
            {single ? (
              sheet(from)
            ) : (
              <>
                <div className="face">{sheet(forward ? from + 1 : index + 1)}</div>
                <div className="face reverse">{sheet(forward ? index : from)}</div>
              </>
            )}
          </div>
        )}
      </div>
      <div className="bookNav">
        <button
          className="circle"
          aria-label="Previous page"
          disabled={index === 0}
          onClick={() => go(index - step)}
        >
          <ArrowLeft />
        </button>
        <div>
          <select
            value={current}
            aria-label="Jump to member"
            onChange={(e) => go(2 * Number(e.target.value))}
          >
            {team.members.map((person, i) => (
              <option key={i} value={i}>
                {person.name}
              </option>
            ))}
          </select>
          <p aria-live="polite">
            {single ? "Page " + (index + 1) : "Pages " + (index + 1) + "–" + (index + 2)} of {count}
          </p>
        </div>
        <button
          className="circle"
          aria-label="Next page"
          disabled={index + step >= count}
          onClick={() => go(index + step)}
        >
          <ArrowRight />
        </button>
      </div>
    </dialog>
  );
}
