import DomainExplorer from "@/components/Landing/DomainExplorer";
import Link from "@/components/ChapterLink";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";
import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner, Heading } from "@/components/chapter/Sections";
import { copy, events, pages, featuredEventCount } from "@/content/site";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="wrap">
        <section id="chapter" className="block split" data-reveal>
          <div className="story">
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
      <JoinBanner />
    </>
  );
}
