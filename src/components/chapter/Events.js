import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { events } from "../data/eventsData";

export default function EventCards({ items = events }) {
  return (
    <div className="posters">
      {items.map((event) => (
        <Link href={"/events/" + event.slug} className="poster" key={event.slug} data-reveal>
          <Image
            src={event.bgImage}
            alt=""
            fill
            sizes="(max-width: 760px) 110vw, 55vw"
            style={{ objectPosition: event.position }}
          />
          <span className="micro">{event.registerLink ? "Registration open" : event.category}</span>
          <div>
            <h3>{event.name}</h3>
            <p>
              {event.title} <ArrowUpRight aria-hidden="true" />
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
