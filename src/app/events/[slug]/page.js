import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { events } from "@/content/site";
import { eventSlug, pageMeta } from "@/lib/chapter";
import Album from "./Album";
export function generateStaticParams() {
  return events.map(({ title }) => ({ slug: eventSlug(title) }));
}
async function findEvent(params) {
  const { slug } = await params;
  const event = events.find((item) => eventSlug(item.title) === decodeURIComponent(slug));
  if (!event) notFound();
  return event;
}
export async function generateMetadata({ params }) {
  const { title, images } = await findEvent(params);
  return pageMeta(title, "/events/" + eventSlug(title), title + " gallery", images[0]);
}
export default async function Event({ params }) {
  const event = await findEvent(params);
  return (
    <article className="wrap page album">
      <Link href="/events" className="textLink">
        <ArrowLeft /> All events
      </Link>
      <h1>{event.title}</h1>
      <Album {...event} />
    </article>
  );
}
