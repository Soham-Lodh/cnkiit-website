import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ArrowLeft } from "lucide-react";
import { events } from "@/components/data/eventsData";
import { instagram, pageMeta } from "@/components/data/chapter";
import { Label } from "@/components/chapter/Brand";

export function generateStaticParams() {
  return events.map(({ slug }) => ({ slug }));
}
async function findEvent(params) {
  const { slug } = await params;
  const event = events.find((item) => item.slug === slug);
  if (!event) notFound();
  return event;
}
export async function generateMetadata({ params }) {
  const event = await findEvent(params);
  return pageMeta(event.name, "/events/" + event.slug, event.description);
}

export default async function Event({ params }) {
  const event = await findEvent(params);
  return (
    <article className="wrap page">
      <Link className="textLink" href="/events">
        <ArrowLeft /> All events
      </Link>
      <div className="feature">
        <Image
          fill
          priority
          sizes="90vw"
          alt=""
          src={event.bgImage}
          style={{ objectPosition: event.position }}
        />
        <div>
          <Label>{event.category}</Label>
          <h1>{event.name}</h1>
        </div>
      </div>
      <div className="split eventInfo">
        <div>
          <h2>{event.title}</h2>
          <p className="intro">{event.description}</p>
        </div>
        <div>
          <p>{event.registerLink ? "Registration open" : "Registration closed"}</p>
          <a className="btn primary" href={event.registerLink || instagram}>
            {event.registerLink ? "Register now" : "Follow for future events"} <ArrowUpRight />
          </a>
        </div>
      </div>
    </article>
  );
}
