"use client";
import Image from "next/image";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Github, Instagram, Linkedin, Search } from "lucide-react";
import memberDataByYear, { currentYear } from "@/components/data/memberDataCombined";

const networks = { instagram: Instagram, linkedin: Linkedin, github: Github };

function Profile({ person, role }) {
  const links = person.social || person.socials || {};
  return (
    <article className="profile">
      <div className="portrait">
        {person.image === "/demo.png" ? (
          <span aria-hidden="true">{person.name[0]}</span>
        ) : (
          <Image
            src={person.image}
            alt=""
            fill
            sizes="(max-width: 600px) 44vw, (max-width: 950px) 29vw, 18vw"
          />
        )}
      </div>
      <h3>{person.name}</h3>
      <p>{role}</p>
      <div className="networks">
        {Object.entries(networks).map(([network, Icon]) => {
          const link = links[network]
            ?.trim()
            .replace(/^(http:\/\/)?(www\.)/, "https://www.")
            .replace(/^http:/, "https:");
          if (!link?.startsWith("https://")) return null;
          return (
            <a key={network} href={link} aria-label={person.name + " on " + network}>
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </article>
  );
}

export default function Directory() {
  const params = useSearchParams();
  const [year, setYear] = useState(currentYear);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(params.get("domain") || "");
  const { leadership, heads, domains } = memberDataByYear[year];
  const groups = [
    ["Leadership", [...leadership, ...heads].map((person) => [person, person.position])],
    ...Object.entries(domains).map(([domain, team]) => [
      domain,
      [
        [team.lead, "Lead"],
        [team.coLead, "Co-lead"],
        ...team.members.map((person) => [person, "Member"]),
      ].filter(([person]) => person),
    ]),
  ];
  const active = groups.some(([name]) => name === filter) ? filter : "";
  const results = groups
    .filter(([name]) => !active || name === active)
    .map(([name, team]) => [
      name,
      team.filter(([person]) => person.name.toLowerCase().includes(query.trim().toLowerCase())),
    ])
    .filter(([, team]) => team.length);

  return (
    <>
      <div className="filters">
        <label>
          <Search size={18} />
          <input
            type="search"
            value={query}
            aria-label="Search by name"
            placeholder="Search by name"
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <select aria-label="Filter by domain" value={active} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All domains</option>
          {groups.map(([name]) => (
            <option key={name}>{name}</option>
          ))}
        </select>
        <select
          aria-label="Year"
          value={year}
          onChange={(e) => {
            setYear(Number(e.target.value));
            setFilter("");
          }}
        >
          {Object.keys(memberDataByYear)
            .reverse()
            .map((y) => (
              <option key={y}>{y}</option>
            ))}
        </select>
      </div>
      <div role="status" className="results">
        {results.length
          ? results.reduce((n, [, team]) => n + team.length, 0) + " profiles"
          : "No matching profiles"}
        {(query || active) && (
          <button
            className="textLink"
            onClick={() => {
              setQuery("");
              setFilter("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      {results.map(([name, people]) => (
        <section key={year + name} className="team">
          <h2>{name}</h2>
          <div className="profiles">
            {people.map(([person, role]) => (
              <Profile key={person.image + person.name} person={person} role={role} />
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
