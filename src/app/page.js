import DomainExplorer from "@/components/Landing/DomainExplorer";
import Link from "@/components/ChapterLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";
import Pillars from "@/components/Landing/Pillars";
import Ticker from "@/components/Landing/Ticker";
import Stats from "@/components/Landing/Stats";
import Path from "@/components/Landing/Path";
import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner, Heading } from "@/components/chapter/Sections";
import { copy, events, pages, featuredEventCount, rosters, currentYear } from "@/content/site";

export default function Home() {
  const roster = rosters[currentYear];
  const students =
    roster.domains.reduce((total, team) => total + team.members.length, 0) +
    roster.leadership.length;
  const stats = [
    {
      value: roster.domains.length,
      suffix: "",
      label: "Domains",
      note: "Web, AI, apps, design and more",
    },
    {
      value: students,
      suffix: "",
      label: "Students in teams",
      note: "Led by students, guided by faculty",
    },
    {
      value: events.length,
      suffix: "",
      label: "Flagship events",
      note: "Metron, Badlav and Cybersearch",
    },
    {
      value: 100,
      suffix: "%",
      label: "Student-run",
      note: "Every team is led by KIIT students",
    },
  ];
  return (
    <>
      <HeroSection />
      <Ticker />
      <Stats items={stats} />
      <div className="wrap">
        <section id="chapter" className="block split">
          <div className="story" data-stagger>
            <Label>{pages.home.label}</Label>
            <h2>
              <Heading text={pages.home.heading} />
            </h2>
            <p className="intro">{copy.home}</p>
            <Link className="textLink" href={pages.about.path}>
              {copy.chapterLink} <ArrowUpRight />
            </Link>
          </div>
          <Gallery />
        </section>
      </div>
      <Pillars />
      <DomainExplorer />
      <div className="wrap">
        <section className="block divided">
          <div className="sectionHead" data-reveal>
            <div>
              <Label>{copy.highlights}</Label>
              <h2>
                <Heading text={copy.eventsHeading} />
              </h2>
            </div>
            <Link href={pages.events.path} className="textLink">
              {copy.allEvents} <ArrowRight />
            </Link>
          </div>
          <EventCards items={events.slice(0, featuredEventCount)} />
        </section>
      </div>
      <Path />
      <JoinBanner />
    </>
  );
}
