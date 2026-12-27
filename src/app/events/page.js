import StructuredData from "@/components/chapter/StructuredData";
import { eventSlug } from "@/lib/chapter";
import { pages, events, brand } from "@/content/site";
import EventCards from "@/components/chapter/Events";
import { PageHeading } from "@/components/chapter/Sections";
import { routeMeta } from "@/lib/chapter";
export const metadata = routeMeta(pages.events);
export default function Events() {
  return (
    <div className="wrap page archive">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          url: brand.url + pages.events.path,
          name: pages.events.title,
          description: pages.events.description,
          mainEntity: {
            "@type": "ItemList",
            itemListElement: events.map(({ name }, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              url: brand.url + pages.events.path + "/" + eventSlug(name),
            })),
          },
        }}
      />
      <PageHeading page={pages.events} />
      <EventCards headingLevel="h2" />
    </div>
  );
}
