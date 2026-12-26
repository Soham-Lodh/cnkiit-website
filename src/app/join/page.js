import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { FAQ, PageHeading } from "@/components/chapter/Sections";
import { recruitment } from "@/content/site";
import { pageMeta } from "@/lib/chapter";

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
          <PageHeading label="Recruitment" description={recruitment.description}>
            Become a <em>ninja.</em>
          </PageHeading>
          <div className="actions">
            <a href={recruitment.url} className="btn primary">
              {recruitment.label} <ArrowUpRight />
            </a>
            <Link className="textLink" href="/about#domains">
              Explore teams <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="joinPhoto">
          <Image
            src={recruitment.photo}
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
