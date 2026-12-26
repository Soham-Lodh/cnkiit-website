import { notFound } from "next/navigation";
import Link from "@/components/ChapterLink";
import { ArrowLeft } from "lucide-react";
import { events, pages, copy } from "@/content/site";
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
  return pageMeta(name, pages.events.path + "/" + eventSlug(name), name + " gallery", images[0]);
}
export default async function Event({ params }) {
  const event = await findEvent(params);
  return (
    <article className="wrap page album">
      <Link href={pages.events.path} className="textLink">
        <ArrowLeft /> {copy.allEvents}
      </Link>
      <h1>{event.name}</h1>
      <Album {...event} />
    </article>
  );
}
