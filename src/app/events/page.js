import { ArrowUpRight } from "lucide-react";
import EventCards from "@/components/chapter/Events";
import { PageHeading, JoinBanner } from "@/components/chapter/Sections";
import { events } from "@/components/data/eventsData";
import { instagram, pageMeta } from "@/components/data/chapter";

export const metadata = pageMeta(
  "Events",
  "/events",
  "Discover KIIT coding contests, cloud workshops, and online challenges.",
);

export default function Events() {
  const open = events.filter((event) => event.registerLink);
  const closed = events.filter((event) => !event.registerLink);
  return (
    <>
      <div className="wrap page">
        <PageHeading label="Contests & workshops">
          Chapter <em>events.</em>
        </PageHeading>
        {open.length > 0 && (
          <section className="eventGroup">
            <h2>Open for registration</h2>
            <EventCards items={open} />
          </section>
        )}
        <div className="notice">
          <p>
            {open.length
              ? "Follow the chapter for new events."
              : "No events are open for registration right now."}
          </p>
          <a className="textLink" href={instagram}>
            Get event updates <ArrowUpRight />
          </a>
        </div>
        {closed.length > 0 && (
          <section className="eventGroup">
            <h2>Past events</h2>
            <EventCards items={closed} />
          </section>
        )}
      </div>
      <JoinBanner />
    </>
  );
}
