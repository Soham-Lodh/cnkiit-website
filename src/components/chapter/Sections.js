import Link from "@/components/ChapterLink";
import Media from "@/components/chapter/Media";
import { ArrowUpRight, Plus } from "lucide-react";
import { Label, Heading } from "./Heading";
import { pages, brand, questions, copy } from "@/content/site";

export { Heading, PageHeading } from "./Heading";
export function JoinBanner() {
  return (
    <section className="banner" data-reveal="scale">
      <Media fill src={brand.banner} alt="" sizes="100vw" />
      <div className="wrap">
        <Label>{copy.recruitmentLabel}</Label>
        <h2>
          <Heading text={copy.recruitmentHeading} />
        </h2>
        <Link className="btn primary" href={pages.join.path}>
          {copy.joinLink} <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="split block rules" data-reveal>
      <div>
        <Label>{copy.faqLabel}</Label>
        <h2>
          {copy.faqHeading[0]}
          <em>{copy.faqHeading[1]}</em>
        </h2>
      </div>
      <div>
        {questions.map(([title, body, label, href]) => (
          <details key={title}>
            <summary>
              {title}
              <Plus aria-hidden="true" />
            </summary>
            <p>
              {body} {href && <Link href={href}>{label}</Link>}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
