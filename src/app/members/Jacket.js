import DomainIcon from "@/components/chapter/DomainIcon";
const covers = [
  ["#292a30", "#ffd098"],
  ["#fa6025", "#24150e"],
  ["#ddd4bd", "#282524"],
  ["#303c49", "#e2e6e6"],
  ["#7b291d", "#ffdfb0"],
  ["#f0af60", "#2d1a10"],
  ["#242326", "#fca679"],
  ["#c6c7c2", "#272a26"],
  ["#ae3017", "#fff5db"],
  ["#40453e", "#f2deb7"],
  ["#202127", "#ffd0b8"],
];
export const volume = (i) => String(i + 1).padStart(2, "0");
export function binding(i) {
  const [color, ink] = covers[(i + 1) % covers.length];
  return { "--binding": color, "--foil": ink, "--lean": i * 19 - 11 + "deg" };
}
export function Jacket({ team, book, year }) {
  return (
    <span className="jacket" aria-hidden="true">
      <span className="imprint">
        Vol. {volume(book)} <span>{year}</span>
      </span>
      <strong>{team.title}</strong>
      <span className="seal">
        <svg viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth=".8">
          <circle cx="100" cy="100" r="85" strokeDasharray="1 3" strokeWidth="4" />
          {Array.from({ length: 13 }, (_, i) => (
            <ellipse
              key={i}
              cx="100"
              cy="100"
              rx="45"
              ry="80"
              transform={"rotate(" + i * 14 + " 100 100)"}
            />
          ))}
          <circle cx="100" cy="100" r="37" />
        </svg>
        <DomainIcon name={team.icon} />
      </span>
      <span className="imprint">
        {team.members.length} members <span>↗</span>
      </span>
    </span>
  );
}
