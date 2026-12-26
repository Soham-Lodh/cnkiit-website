import DomainExplorer from "@/components/Landing/DomainExplorer";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";
import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner } from "@/components/chapter/Sections";
import { copy, events } from "@/content/site";

export default function Home() {
  return (
    <>
      <HeroSection />
      <div className="wrap">
        <section id="chapter" className="block split" data-reveal>
          <div className="story">
            <Label>Inside the chapter</Label>
            <h2>
              Code with <em>people.</em>
            </h2>
            <p className="intro">{copy.home}</p>
            <Link className="textLink" href="/about">
              More about us <ArrowUpRight />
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
              <Label>Chapter highlights</Label>
              <h2>
                Our <em>events.</em>
              </h2>
            </div>
            <Link href="/events" className="textLink">
              All events <ArrowRight />
            </Link>
          </div>
          <EventCards items={events.slice(0, 3)} />
        </section>
      </div>
      <JoinBanner />
    </>
  );
}
