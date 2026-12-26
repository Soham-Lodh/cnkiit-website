import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";
import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner } from "@/components/chapter/Sections";
import { brand, copy, rosters, currentYear, events } from "@/content/site";

export default function Home() {
  const domains = rosters[currentYear].slice(1);
  return (
    <>
      <HeroSection />
      <div className="wrap">
        <section id="chapter" className="block split" data-reveal>
          <div className="story">
            <Label>Inside the chapter</Label>
            <h2>
              Beyond the
              <br />
              <em>classroom.</em>
            </h2>
            <p className="intro">{copy.home}</p>
            <Link className="textLink" href="/about">
              More about us <ArrowUpRight />
            </Link>
          </div>
          <Gallery />
        </section>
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
        <section className="block divided">
          <div className="sectionHead" data-reveal>
            <div>
              <Label>
                {domains.length} domains • {currentYear}
              </Label>
              <h2>
                Meet the <em>ninjas.</em>
              </h2>
            </div>
            <Link href="/members" className="textLink">
              Member directory <ArrowRight />
            </Link>
          </div>
          <Link className="panorama" href="/members" aria-label="Meet the chapter members">
            <Image src={brand.teamPhoto} alt={brand.name + " team"} fill sizes="90vw" />
          </Link>
        </section>
      </div>
      <JoinBanner />
    </>
  );
}
