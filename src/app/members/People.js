import { ArrowUpRight, Github, Instagram, Linkedin } from "lucide-react";
import { mentor, copy } from "@/content/site";
import DomainIcon from "@/components/chapter/DomainIcon";
import Media from "@/components/chapter/Media";
const networks = { instagram: Instagram, linkedin: Linkedin, github: Github };
export function Socials({ person }) {
  return (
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
  );
}
export function Mentor({ pending }) {
  return (
    <section className="mentor" aria-label={mentor.role}>
      <div className="mentorPhoto">
        {!pending && (
          <Media
            src={mentor.image}
            alt={mentor.name}
            fill
            priority
            sizes="(max-width:600px) 140px, 240px"
          />
        )}
      </div>
      <div className="mentorBio">
        <h2 className="micro">
          <DomainIcon name="FaUserShield" />
          {mentor.role}
        </h2>
        <h3>{mentor.name}</h3>
        <p>{mentor.position}</p>
        <p>{mentor.bio}</p>
        <a className="textLink" href={mentor.profile} target="_blank" rel="noreferrer">
          {copy.mentorLink}
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

export function Leadership({ people, pending }) {
  if (!people.length) return null;
  return (
    <section className="leaders" aria-label={copy.leadership}>
      <h2>{copy.leadership}</h2>
      <div className="leaderGrid">
        {people.map((person) => (
          <article className="spot" key={person.name}>
            <div className="rank" aria-hidden="true">
              <DomainIcon
                name={
                  {
                    President: "FaUserShield",
                    "Head of Operations": "FaHandshake",
                    "Head of Technology": "FaCode",
                    "Head of Creative": "FaPaintbrush",
                  }[person.role]
                }
              />
            </div>
            <div className="leaderPhoto">
              {!pending &&
                (person.image ? (
                  <Media
                    src={person.image}
                    alt={person.name}
                    fill
                    sizes="(max-width:650px) 43vw, (max-width:960px) 28vw, 17vw"
                  />
                ) : (
                  person.name[0]
                ))}
            </div>
            <h3>{person.name}</h3>
            <p>{person.role}</p>
            <Socials person={person} />
          </article>
        ))}
      </div>
    </section>
  );
}
