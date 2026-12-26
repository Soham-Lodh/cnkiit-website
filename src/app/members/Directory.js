"use client";
import { useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { pages, copy, mentor, rosters, currentYear } from "@/content/site";
import DomainIcon from "@/components/chapter/DomainIcon";
import { Mentor, Leadership } from "./People";
import { useCycle, Playback } from "@/components/useCycle";
import Reader from "./Reader";
import { Jacket, volume, binding } from "./Jacket";

export default function Directory() {
  const params = useSearchParams();
  return <PeopleDirectory domain={params.get("domain")} />;
}
export function PeopleDirectory({ domain, pending = false }) {
  const [year, setYear] = useState(currentYear),
    [query, setQuery] = useState(""),
    [active, setActive] = useState(0);
  const { leadership, domains: shelf } = rosters[year];
  const shelfRef = useRef(null);
  const [reading, setReading] = useState(() => {
    const book = shelf.findIndex((team) => team.title === domain);
    return book < 0 ? null : { book, member: 0 };
  });
  const term = query.trim().toLowerCase();
  const cycle = useCycle(
    shelfRef,
    () => setActive((i) => (i + 1) % shelf.length),
    !pending && !term && !reading && shelf.length > 1,
  );
  const leaders = leadership.filter((person) => person.name.toLowerCase().includes(term));
  const showMentor = mentor.name.toLowerCase().includes(term);
  const matches = term
    ? shelf.flatMap((team, book) =>
        team.members.flatMap((person, member) =>
          person.name.toLowerCase().includes(term) ? [{ person, member, book }] : [],
        ),
      )
    : [];
  const total = matches.length + leaders.length + Number(showMentor);
  function open(target, book, member = 0) {
    const r = target.getBoundingClientRect();
    setReading({ book, member, origin: { x: r.x + r.width / 2, y: r.y + r.height / 2 } });
  }
  function close() {
    setReading(null);
    if (domain) window.history.replaceState(null, "", pages.members.path);
  }
  return (
    <>
      <div className="shelfTools">
        <p>
          <BookOpen size={18} />
          {copy.domainHint}
        </p>
        <label>
          <Search size={17} />
          <input
            type="search"
            aria-label="Search by name"
            placeholder="Search by name"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select
          aria-label="Year"
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
            setActive(0);
          }}
        >
          {Object.keys(rosters)
            .reverse()
            .map((y) => (
              <option key={y}>{y}</option>
            ))}
        </select>
      </div>
      {showMentor && <Mentor pending={pending} />}
      <Leadership people={leaders} pending={pending} />
      {term ? (
        <div className="matches">
          <p role="status">{total ? total + " matching profiles" : "No matching profiles"}</p>
          {matches.map(({ person, book, member }) => (
            <button key={book + "-" + member} onClick={(e) => open(e.currentTarget, book, member)}>
              <span>{person.name}</span>
              <small>{shelf[book].title}</small>
              <ArrowUpRight size={18} />
            </button>
          ))}
          <button className="textLink" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      ) : (
        <section className="domainShelf">
          <div className="shelfTitle">
            <h2>{copy.domains}</h2>
            {shelf.length > 1 && <Playback cycle={cycle} label="book highlights" />}
          </div>
          <div
            ref={shelfRef}
            className="shelf"
            aria-label={"Domain books for " + year}
            role="group"
          >
            {shelf.map((team, i) => (
              <button
                type="button"
                key={year + team.title}
                className={"volume" + (i === active ? " featured" : "")}
                style={binding(i)}
                aria-haspopup="dialog"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setActive(i);
                }}
                onFocus={() => setActive(i)}
                onClick={(e) => open(e.currentTarget, i)}
              >
                <span className="spine">
                  <small>{volume(i)}</small>
                  <span>{team.title}</span>
                  <DomainIcon name={team.icon} />
                </span>
                <Jacket team={team} book={i} year={year} />
              </button>
            ))}
          </div>
        </section>
      )}
      {reading && <Reader {...reading} team={shelf[reading.book]} year={year} onClose={close} />}
    </>
  );
}
