import { notFound } from "next/navigation";
import Link from "@/components/ChapterLink";
import { ArrowLeft } from "lucide-react";
import StructuredData from "@/components/chapter/StructuredData";
import { brand, events, pages, copy } from "@/content/site";
import { eventSlug, pageMeta } from "@/lib/chapter";
import Album from "./Album";
export function generateStaticParams() {
  return events.map(({ name }) => ({ slug: eventSlug(name) }));
}
async function findEvent(params) {
  const { slug } = await params;
  const event = events.find((item) => eventSlug(item.name) === decodeURIComponent(slug));
  if (!event) notFound();
  return event;
}
export async function generateMetadata({ params }) {
  const { name, images } = await findEvent(params);
  return pageMeta(
    name,
    pages.events.path + "/" + eventSlug(name),
    "Browse the " +
      name +
      " gallery from Coding Ninjas KIIT Chapter at KIIT University, Bhubaneswar.",
    images[0],
  );
}
export default async function Event({ params }) {
  const event = await findEvent(params);
  return (
    <article className="wrap page album">
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: brand.url + "/" },
            {
              "@type": "ListItem",
              position: 2,
              name: pages.events.title,
              item: brand.url + pages.events.path,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: event.name,
              item: brand.url + pages.events.path + "/" + eventSlug(event.name),
            },
          ],
        }}
      />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: event.name,
          url: brand.url + pages.events.path + "/" + eventSlug(event.name),
          isPartOf: { "@id": brand.url + "/#website" },
          image: event.images.map((src) => new URL(src, brand.url).href),
        }}
      />
      <Link href={pages.events.path} className="textLink">
        <ArrowLeft /> {copy.allEvents}
      </Link>
      <h1>{event.name}</h1>
      <Album {...event} />
    </article>
  );
}
