"use client";
import { useEffect, useState } from "react";

import { ArrowUpRight, BookOpen } from "lucide-react";
import { pages, copy, mentor, rosters, currentYear } from "@/content/site";
import { Mentor, Leadership } from "./People";
import dynamic from "next/dynamic";
import ExpandingSearchDock from "@/components/ui/ExpandingSearchDock";
import { TacticalButton } from "@/components/ui/Buttons";

const Reader = dynamic(() => import("./Reader"), {
  loading: () => <div className="bookLoading shimmer" role="status" aria-label="Opening book" />,
});
import DomainShelf from "./DomainShelf";

export default function Directory() {
  return <PeopleDirectory />;
}

export function PeopleDirectory({ pending = false }) {
  const [year, setYear] = useState(currentYear),
    [query, setQuery] = useState("");
  const { leadership, domains: shelf } = rosters[year];
  const [reading, setReading] = useState(null);
  useEffect(() => {
    if (pending) return;
    function sync() {
      const name = new URLSearchParams(location.search).get("domain");
      const book = shelf.findIndex((team) => team.title === name);
      setReading(book < 0 ? null : { book, member: 0 });
    }
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [pending, shelf]);
  const term = query.trim().toLowerCase();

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
    if (new URLSearchParams(location.search).has("domain"))
      window.history.replaceState(null, "", pages.members.path);
  }
  return (
    <>
      <div className="shelfTools">
        <p>
          <BookOpen size={18} />
          {copy.domainHint}
        </p>
        <ExpandingSearchDock
          value={query}
          onQueryChange={setQuery}
          placeholder="Search by name"
          ariaLabel="Search by name"
          inputType="search"
          defaultExpanded
          expandedWidth={280}
        />
        <select
          aria-label="Year"
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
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
          <TacticalButton onClick={() => setQuery("")}>Clear search</TacticalButton>
        </div>
      ) : (
        <DomainShelf
          key={year}
          year={year}
          teams={shelf}
          disabled={pending || !!reading}
          open={open}
        />
      )}
      {reading && <Reader {...reading} team={shelf[reading.book]} year={year} onClose={close} />}
    </>
  );
}
