import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { events } from "@/content/site";
import { eventSlug } from "@/lib/chapter";
export default function EventCards({ items = events }) {
  return (
    <div className="posters">
      {items.map(({ title, images }, i) => (
        <Link key={title} href={"/events/" + eventSlug(title)} className="poster" data-reveal>
          {images[0] && <Image src={images[0]} alt="" fill sizes="(max-width:760px) 100vw,55vw" />}
          <span className="posterTop">
            <span className="micro">
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="circle">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </span>
          <h3>{title}</h3>
        </Link>
      ))}
    </div>
  );
}
