import { crestFrame, crestRule, crests, star } from "./crests";
export default function DomainIcon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 76 76" fill="currentColor">
      <path fill="none" stroke="currentColor" strokeWidth="2" d={crestFrame} />
      <path transform="translate(6 6)" fillRule={crestRule(name)} d={crests[name] || star} />
    </svg>
  );
}
