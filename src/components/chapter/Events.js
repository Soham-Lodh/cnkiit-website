"use client";
import Link from "@/components/ChapterLink";
import Media from "./Media";
import { useCycle } from "../useCycle";
import { useState, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { events, pages } from "@/content/site";
import { eventSlug } from "@/lib/chapter";

function Cover({ images }) {
  const frame = useRef(null);
  const [i, set] = useState(0);
  useCycle(frame, () => set((n) => (n + 1) % images.length), images.length > 1);
  return (
    <span className="cover" ref={frame}>
      <Media src={images[i]} alt="" fill sizes="(max-width:760px) 100vw,55vw" />
    </span>
  );
}

export default function EventCards({ items = events, headingLevel: Heading = "h3" }) {
  return (
    <div className="posters">
      {items.map(({ name, images }, i) => (
        <Link
          key={name}
          href={pages.events.path + "/" + eventSlug(name)}
          className="poster spot"
          data-reveal
        >
          {images[0] && <Cover images={images} />}
          <span className="posterTop">
            <span className="micro">
              {String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
            </span>
            <span className="posterArrow">
              <ArrowUpRight aria-hidden="true" />
            </span>
          </span>
          <Heading>{name}</Heading>
        </Link>
      ))}
    </div>
  );
}
