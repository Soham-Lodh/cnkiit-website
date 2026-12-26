import EventCards from "@/components/chapter/Events";
import { PageHeading } from "@/components/chapter/Sections";
import { pageMeta } from "@/lib/chapter";
export const metadata = pageMeta("Events", "/events", "Browse the Coding Ninjas KIIT event galleries.");
export default function Events() {
  return (
    <div className="wrap page archive">
      <PageHeading label="Archive">
        Chapter <em>events.</em>
      </PageHeading>
      <EventCards />
    </div>
  );
}
