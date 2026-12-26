import Signal from "./Signal";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { Label } from "./Brand";
import { brand, questions } from "@/content/site";

export function PageHeading({ label, children, description }) {
  return (
    <div className="pageHeading">
      <Signal />
      <Label>{label}</Label>
      <h1>{children}</h1>
      {description && <p className="intro">{description}</p>}
    </div>
  );
}

export function JoinBanner() {
  return (
    <section className="banner" data-reveal>
      <Image fill src={brand.banner} alt="" sizes="100vw" />
      <div className="wrap">
        <Label>Join the chapter</Label>
        <h2>
          Find your <em>team.</em>
        </h2>
        <Link className="btn primary" href="/join">
          How to join <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="split block rules" data-reveal>
      <div>
        <Label>FAQ</Label>
        <h2>
          Questions<em>?</em>
        </h2>
      </div>
      <div>
        {questions.map(([title, body, label, href]) => (
          <details key={title}>
            <summary>
              {title}
              <Plus aria-hidden="true" />
            </summary>
            <p>
              {body} {href && <Link href={href}>{label}</Link>}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
