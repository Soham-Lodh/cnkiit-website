import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Label } from "@/components/chapter/Brand";
import { FAQ, JoinBanner, PageHeading } from "@/components/chapter/Sections";
import Gallery from "@/components/chapter/Gallery";
import { pageMeta } from "@/components/data/chapter";
import memberDataByYear, { currentYear } from "@/components/data/memberDataCombined";

export const metadata = pageMeta(
  "About",
  "/about",
  "How Coding Ninjas at KIIT learns together, builds projects, and runs student events.",
);

const activities = {
  "Web Development": "Build interfaces, APIs, and full-stack applications.",
  "AI / Machine Learning": "Work with datasets, train models, and test predictions.",
  "App Development": "Turn ideas into mobile apps and test them on real devices.",
  Cybersecurity: "Study how to keep software, networks, and data safe.",
  "Design & Branding": "Shape the chapter’s visual identity, from posters to product interfaces.",
  "Competitive Programming": "Practise algorithms, discuss solutions, and compete against the clock.",
  "Public Relations": "Connect speakers, campus communities, and partner organisations.",
  Marketing: "Plan campaigns that bring students to our events.",
  Administration: "Coordinate venues, schedules, volunteers, and event logistics.",
  Socials: "Capture campus moments and tell the chapter’s stories online.",
};

export default function About() {
  const { domains } = memberDataByYear[currentYear];
  return (
    <>
      <div className="wrap page compact">
        <div className="split">
          <PageHeading
            label="About the chapter"
            description="Coding Ninjas is a student-run tech community at KIIT University in Bhubaneswar. We bring students from different disciplines together to build software and learn from each other."
          >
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
            {Object.entries(domains).map(([name, { icon: Icon }]) => (
              <Link
                key={name}
                className="domain"
                href={"/members?domain=" + encodeURIComponent(name)}
                data-reveal
              >
                <Icon aria-hidden="true" />
                <div>
                  <h3>{name}</h3>
                  <p>{activities[name]}</p>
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
