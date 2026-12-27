import { ArrowUpRight } from "lucide-react";
import Link from "@/components/ChapterLink";
import { Label } from "@/components/chapter/Brand";
import { FAQ, JoinBanner, PageHeading, Heading } from "@/components/chapter/Sections";
import Gallery from "@/components/chapter/Gallery";
import { routeMeta } from "@/lib/chapter";
import { pages, domains, copy, currentYear } from "@/content/site";
import DomainIcon from "@/components/chapter/DomainIcon";

export const metadata = routeMeta(pages.about);

export default function About() {
  return (
    <>
      <div className="wrap page compact">
        <div className="split">
          <PageHeading page={pages.about} description={copy.about} />
          <Gallery />
        </div>
        <section id="domains" className="block split rules divided">
          <div className="pinned">
            <Label>{currentYear} teams</Label>
            <h2>
              <Heading text={copy.domainHeading} />
            </h2>
            <p className="intro">{copy.pickTeam}</p>
          </div>
          <div>
            {domains.map(({ title: name, icon, description }) => (
              <Link
                key={name}
                className="domain spot"
                href={pages.members.path + "?domain=" + encodeURIComponent(name)}
                data-reveal
              >
                <DomainIcon name={icon} />
                <div>
                  <h3>{name}</h3>
                  <p>{description}</p>
                </div>
                <ArrowUpRight aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
        <FAQ />
      </div>
      <JoinBanner />
    </>
  );
}
