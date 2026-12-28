import Link from "@/components/ChapterLink";
import { ArrowUpRight } from "lucide-react";
import { Label } from "../chapter/Brand";
import { Heading } from "../chapter/Heading";
import { ScrollReveal, StaggerGrid, StaggerItem } from "@/components/ui/MotionPrimitives";
import { pages, copy, instagram, instagramHandle } from "@/content/site";

const steps = [
  {
    n: "01",
    title: "Follow the chapter",
    body: (
      <>
        Catch intake dates and event drops on <a href={instagram}>Instagram @{instagramHandle}</a>.
      </>
    ),
  },
  {
    n: "02",
    title: "Choose a team",
    body: "Pick a team based on what you want to build, design or organise.",
  },
  {
    n: "03",
    title: "Apply and build",
    body: "Send your application when intake opens. Bring curiosity and the will to show up.",
  },
];

export default function Path({ bare = false }) {
  return (
    <section className={"block pathBlock" + (bare ? "" : " wrap")} aria-labelledby="path-title">
      <ScrollReveal className="sectionHead" y={20}>
        <div>
          <Label>Your path in</Label>
          <h2 id="path-title">
            <Heading text={["Three steps.", "One crew."]} />
          </h2>
        </div>
        <Link className="textLink" href={pages.events.path}>
          {copy.pastEvents} <ArrowUpRight />
        </Link>
      </ScrollReveal>
      <StaggerGrid className="steps" stagger={0.09}>
        {steps.map(({ n, title, body }) => (
          <StaggerItem key={n}>
            <div className="step spot" style={{ height: "100%" }}>
              <span className="stepNo" aria-hidden="true">
                {n}
              </span>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </section>
  );
}
