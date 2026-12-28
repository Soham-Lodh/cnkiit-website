import { ArrowRight, ArrowUpRight } from "lucide-react";
import Media from "@/components/chapter/Media";
import { FAQ, PageHeading } from "@/components/chapter/Sections";
import Path from "@/components/Landing/Path";
import { pages, recruitment, copy, questions, brand } from "@/content/site";
import StructuredData from "@/components/chapter/StructuredData";
import { routeMeta } from "@/lib/chapter";
import ShinyButton from "@/components/ui/ShinyButton";
import { TacticalButton } from "@/components/ui/Buttons";

export const metadata = routeMeta(pages.join);

export default function Join() {
  return (
    <div className="wrap page compact">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: questions.map(([question, answer]) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
          })),
          isPartOf: { "@id": brand.url + "/#website" },
        }}
      />
      <section className="split">
        <div>
          <PageHeading page={pages.join} description={recruitment.description} />
          <div className="actions">
            <ShinyButton
              href={recruitment.url}
              external
              label={recruitment.label}
              icon={<ArrowUpRight />}
              cornerRadius={14}
              fillColor="#090807"
              accentColor="#ff5f00"
              accentSoftColor="#ffa266"
            />
            <TacticalButton href={pages.members.path + "#domains"}>
              {copy.joinTeams} <ArrowRight />
            </TacticalButton>
          </div>
        </div>
        <div className="joinPhoto">
          <Media
            src={recruitment.photo}
            alt="Students at a chapter gathering on campus"
            priority
            fill
            sizes="(max-width:760px) 90vw, 44vw"
          />
        </div>
      </section>
      <Path bare />
      <FAQ />
    </div>
  );
}
