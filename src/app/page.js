import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import HeroSection from "@/components/Landing/Herosection";
import { Label } from "@/components/chapter/Brand";
import EventCards from "@/components/chapter/Events";
import Gallery from "@/components/chapter/Gallery";
import { JoinBanner } from "@/components/chapter/Sections";
import memberDataByYear, { currentYear } from "@/components/data/memberDataCombined";

export default function Home() {
  const { domains } = memberDataByYear[currentYear];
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
            <p className="intro">
              Bring a half-built app, a tricky algorithm, or your first design. At KIIT, we learn by
              working through problems together in workshops, coding contests, and student projects.
            </p>
            <Link className="textLink" href="/about">
              More about us <ArrowUpRight />
            </Link>
          </div>
          <Gallery />
        </section>
      </div>

      <div className="domainStrip" aria-hidden="true">
        <div>
          {Object.keys(domains).map((name) => (
            <span key={name}>
              <svg viewBox="0 0 48 48" fill="currentColor">
                <path
                  fillRule="evenodd"
                  d="M24 0 29 16 48 24 32 29 24 48 19 32 0 24 16 19ZM24 19a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z"
                />
              </svg>
              {name}
            </span>
          ))}
        </div>
      </div>
      <div className="wrap">
        <section className="block">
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
          <EventCards />
        </section>
        <section className="block divided">
          <div className="sectionHead" data-reveal>
            <div>
              <Label>
                {Object.keys(domains).length} domains • {currentYear}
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
            <Image src="/memberHero.jpg" alt="Coding Ninjas KIIT team" fill sizes="90vw" />
          </Link>
        </section>
      </div>
      <JoinBanner />
    </>
  );
}
