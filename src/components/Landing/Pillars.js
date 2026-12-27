import Link from "@/components/ChapterLink";
import { ArrowUpRight, Code2, Trophy, Users, Sparkles } from "lucide-react";
import { Label } from "../chapter/Brand";
import { Heading } from "../chapter/Heading";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { pages } from "@/content/site";

const cards = [
  {
    href: pages.members.path + "#domains",
    icon: Code2,
    title: "Build real work",
    body: "Join a domain team and ship interfaces, models and events that people use.",
  },
  {
    href: pages.events.path,
    icon: Trophy,
    title: "Compete and learn",
    body: "Coding contests, hands-on workshops and tech talks run through the year.",
  },
  {
    href: pages.members.path,
    icon: Users,
    title: "One crew, every skill",
    body: "Developers, designers, writers and organisers build side by side.",
  },
  {
    href: pages.join.path,
    icon: Sparkles,
    title: "Lead the next batch",
    body: "Take ownership of a team, an event or a room full of juniors.",
  },
];

export default function Pillars() {
  return (
    <section className="wrap block pillars" aria-labelledby="pillars-title">
      <ScrollReveal className="sectionHead" y={20}>
        <div>
          <Label>The chapter code</Label>
          <h2 id="pillars-title">
            <Heading text={["Quiet grind.", "Loud results."]} />
          </h2>
        </div>
        <p className="intro">
          A student-run crew at KIIT. We learn in public, build in teams and hold each other to a
          high standard.
        </p>
      </ScrollReveal>
      <StaggerGrid className="bento" stagger={0.08}>
        <article className="bentoCard bentoLead spot">
          <span className="bentoGlyph" aria-hidden="true">
            忍
          </span>
          <span className="sealGlyph" aria-hidden="true">
            忍
          </span>
          <span className="micro">01 — Mindset</span>
          <div>
            <h3>Discipline in motion.</h3>
            <p>
              Ninjas train in silence and deliver when it counts. We bring the same calm focus to
              code, design and every event we run.
            </p>
            <Link className="textLink" href={pages.members.path + "#domains"}>
              Explore the teams <ArrowUpRight />
            </Link>
          </div>
        </article>
        {cards.map(({ href, icon: Icon, title, body }) => (
          <StaggerItem key={title}>
            <Link href={href} className="bentoCard spot" style={{ height: "100%" }}>
              <span className="bentoIcon">
                <Icon aria-hidden="true" />
              </span>
              <span className="bentoGo" aria-hidden="true">
                <ArrowUpRight />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
