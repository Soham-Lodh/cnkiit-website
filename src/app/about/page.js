import { FAQ, JoinBanner, PageHeading } from "@/components/chapter/Sections";
import Gallery from "@/components/chapter/Gallery";
import { routeMeta } from "@/lib/chapter";
import { pages, copy } from "@/content/site";
import Pillars from "@/components/Landing/Pillars";

export const metadata = routeMeta(pages.about);

export default function About() {
  return (
    <>
      <div className="wrap page compact">
        <div className="split">
          <PageHeading page={pages.about} description={copy.about} />
          <Gallery />
        </div>
      </div>
      <Pillars />
      <div className="wrap">
        <FAQ />
      </div>
      <JoinBanner />
    </>
  );
}
