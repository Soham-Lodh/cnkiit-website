import Link from "@/components/ChapterLink";
import Media from "@/components/chapter/Media";
import { ArrowUpRight, Plus } from "lucide-react";
import { Label, Heading } from "./Heading";
import { pages, brand, questions, copy } from "@/content/site";
import ShinyButton from "@/components/ui/ShinyButton";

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
        <div style={{ marginTop: 34 }}>
          <ShinyButton
            href={pages.join.path}
            label={copy.joinLink}
            icon={<ArrowUpRight />}
            cornerRadius={14}
            fillColor="#0b0806"
            accentColor="#ff5f00"
            accentSoftColor="#ffab70"
          />
        </div>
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
