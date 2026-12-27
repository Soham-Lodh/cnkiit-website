import { ArrowRight, ArrowUpRight } from "lucide-react";
import Media from "@/components/chapter/Media";
import Link from "@/components/ChapterLink";
import { FAQ, PageHeading } from "@/components/chapter/Sections";
import Path from "@/components/Landing/Path";
import { pages, recruitment, copy } from "@/content/site";
import { routeMeta } from "@/lib/chapter";

export const metadata = routeMeta(pages.join);
export default function Join() {
  return (
    <div className="wrap page compact">
      <section className="split">
        <div>
          <PageHeading page={pages.join} description={recruitment.description} />
          <div className="actions">
            <a href={recruitment.url} className="btn primary">
              {recruitment.label} <ArrowUpRight />
            </a>
            <Link className="textLink" href={pages.members.path + "#domains"}>
              {copy.joinTeams} <ArrowRight />
            </Link>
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
