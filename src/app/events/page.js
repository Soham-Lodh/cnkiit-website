import { pages } from "@/content/site";
import EventCards from "@/components/chapter/Events";
import { PageHeading } from "@/components/chapter/Sections";
import { routeMeta } from "@/lib/chapter";
export const metadata = routeMeta(pages.events);
export default function Events() {
  return (
    <div className="wrap page archive">
      <PageHeading page={pages.events} />
      <EventCards headingLevel="h2" />
    </div>
  );
}
