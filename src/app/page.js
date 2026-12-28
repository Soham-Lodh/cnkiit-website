import DomainExplorer from "@/components/Landing/DomainExplorer";
import Link from "@/components/ChapterLink";
import { TacticalButton } from "@/components/ui/Buttons";
import { ArrowRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";

import Ticker from "@/components/Landing/Ticker";
import Stats from "@/components/Landing/Stats";

import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner, Heading } from "@/components/chapter/Sections";
import { KineticRule, ScrollReveal } from "@/components/ui/MotionPrimitives";
import { copy, events, pages, featuredEventCount, rosters, currentYear, brand } from "@/content/site";

export default function Home() {
  const roster = rosters[currentYear];
  const students =
    roster.domains.reduce((total, team) => total + team.members.length, 0) +
    roster.leadership.length;
  const stats = [
    {
      value: roster.domains.length,
      suffix: "",
      label: "Teams",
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
      note: events
        .slice(0, 3)
        .map((e) => e.name)
        .join(" · "),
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
      <link rel="preload" as="image" href={brand.stride} type="image/webp" />
      <link rel="preload" as="image" href={brand.steel} type="image/webp" />
      <HeroSection />
      <Ticker />
      <ScrollReveal y={18}>
        <Stats items={stats} />
      </ScrollReveal>
      <div className="wrap">
        <KineticRule />
        <section id="chapter" className="block split">
          <ScrollReveal className="story" y={24}>
            <Label>{pages.home.label}</Label>
            <h2>
              <Heading text={pages.home.heading} />
            </h2>
            <p className="intro">{copy.home}</p>
            <div style={{ marginTop: 28 }}>
              <TacticalButton href={pages.events.path}>
                {copy.pastEvents} <ArrowRight />
              </TacticalButton>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1} y={32} scale={0.97}>
            <Gallery />
          </ScrollReveal>
        </section>
      </div>

      <DomainExplorer />
      <div className="wrap">
        <section className="block divided">
          <ScrollReveal className="sectionHead" y={20}>
            <div>
              <Label>{copy.highlights}</Label>
              <h2>
                <Heading text={copy.eventsHeading} />
              </h2>
            </div>
            <Link href={pages.events.path} className="textLink">
              {copy.allEvents} <ArrowRight />
            </Link>
          </ScrollReveal>
          <EventCards items={events.slice(0, featuredEventCount)} />
        </section>
      </div>

      <JoinBanner />
    </>
  );
}
