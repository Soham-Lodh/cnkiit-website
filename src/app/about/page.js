import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Label } from "@/components/chapter/Brand";
import { FAQ, JoinBanner, PageHeading } from "@/components/chapter/Sections";
import Gallery from "@/components/chapter/Gallery";
import { pageMeta } from "@/lib/chapter";
import { rosters, copy, currentYear } from "@/content/site";
import DomainIcon from "@/components/chapter/DomainIcon";

export const metadata = pageMeta(
  "About",
  "/about",
  "How Coding Ninjas at KIIT learns together, builds projects, and runs student events.",
);

export default function About() {
  const domains = rosters[currentYear].slice(1);
  return (
    <>
      <div className="wrap page compact">
        <div className="split">
          <PageHeading label="About the chapter" description={copy.about}>
            Learn by <em>doing.</em>
          </PageHeading>
          <Gallery />
        </div>
        <section id="domains" className="block split rules divided">
          <div className="pinned">
            <Label>{currentYear} teams</Label>
            <h2>
              Our <em>domains.</em>
            </h2>
            <p className="intro">Pick a team to meet its leads and members.</p>
          </div>
          <div>
            {domains.map(({ title: name, icon, description }) => (
              <Link
                key={name}
                className="domain"
                href={"/members?domain=" + encodeURIComponent(name)}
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
