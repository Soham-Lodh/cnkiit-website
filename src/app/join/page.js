import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FAQ, PageHeading } from "@/components/chapter/Sections";
import { instagram, pageMeta } from "@/components/data/chapter";

export const metadata = pageMeta(
  "Join us",
  "/join",
  "Find recruitment updates and explore teams at Coding Ninjas KIIT.",
);
export default function Join() {
  return (
    <div className="wrap page compact">
      <section className="split">
        <div>
          <PageHeading
            label="Recruitment"
            description="Applications for the 2026 team have closed. Follow the chapter for the next recruitment announcement and application link."
          >
            Become a <em>ninja.</em>
          </PageHeading>
          <div className="actions">
            <a href={instagram} className="btn primary">
              Recruitment updates <ArrowUpRight />
            </a>
            <Link className="textLink" href="/about#domains">
              Explore teams <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="joinPhoto">
          <Image
            src="/event1.jpg"
            alt="Students at a chapter gathering on campus"
            priority
            fill
            sizes="(max-width:760px) 90vw, 44vw"
          />
        </div>
      </section>
      <FAQ />
    </div>
  );
}
