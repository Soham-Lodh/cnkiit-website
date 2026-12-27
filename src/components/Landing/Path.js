import Link from "@/components/ChapterLink";
import { ArrowUpRight } from "lucide-react";
import { Label } from "../chapter/Brand";
import { Heading } from "../chapter/Heading";
import { pages, instagram, instagramHandle } from "@/content/site";

const steps = [
  {
    n: "01",
    title: "Follow the chapter",
    body: (
      <>
        Catch intake dates and event drops on{" "}
        <a href={instagram}>Instagram @{instagramHandle}</a>.
      </>
    ),
  },
  {
    n: "02",
    title: "Find your domain",
    body: "Explore ten teams and pick where you want to build, design or organise.",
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
      <div className="sectionHead" data-reveal>
        <div>
          <Label>Your path in</Label>
          <h2 id="path-title">
            <Heading text={["Three steps.", "One crew."]} />
          </h2>
        </div>
        <Link className="textLink" href={pages.join.path}>
          {pages.join.title} <ArrowUpRight />
        </Link>
      </div>
      <ol className="steps" data-stagger>
        {steps.map(({ n, title, body }) => (
          <li className="step spot" key={n}>
            <span className="stepNo" aria-hidden="true">
              {n}
            </span>
            <h3>{title}</h3>
            <p>{body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
