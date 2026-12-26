import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { events } from "@/content/site";
import { eventSlug } from "@/lib/chapter";
export default function EventCards({ items = events }) {
  return (
    <div className="posters">
      {items.map(({ title, images }) => (
        <Link key={title} href={"/events/" + eventSlug(title)} className="poster" data-reveal>
          {images[0] && <Image src={images[0]} alt="" fill sizes="(max-width:760px) 100vw,55vw" />}
          <span className="circle">
            <ArrowUpRight aria-hidden="true" />
          </span>
          <h3>{title}</h3>
        </Link>
      ))}
    </div>
  );
}
