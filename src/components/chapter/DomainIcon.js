import { crests, star } from "./crests";
export default function DomainIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 76 76" fill="currentColor">
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        d="M5 25 19 9 30 5M46 5 57 9 71 25M71 51 57 67 46 71M30 71 19 67 5 51"
      />
      <path
        transform="translate(6 6)"
        fillRule={name === "FaHashtag" ? "nonzero" : "evenodd"}
        d={crests[name] || star}
      />
    </svg>
  );
}
