import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Plus } from "lucide-react";
import { Label } from "./Brand";
import { instagram } from "../data/chapter";

export function PageHeading({ label, children, description }) {
  return (
    <div className="pageHeading">
      <Label>{label}</Label>
      <h1>{children}</h1>
      {description && <p className="intro">{description}</p>}
    </div>
  );
}

export function JoinBanner() {
  return (
    <section className="banner" data-reveal>
      <Image fill src="/Hero.png" alt="" sizes="100vw" />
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
  const questions = [
    [
      "Who can join the chapter?",
      "Any KIIT student can apply during recruitment. You can contribute through coding, design, communications, or event operations.",
    ],
    [
      "Do I need coding experience?",
      "Beginners are welcome. Workshops and peer sessions give you a place to start, and several teams focus on creative and organisational work.",
    ],
    [
      "What happens at chapter events?",
      <>
        We run coding contests, hands-on workshops, tech talks, and multi-day challenges.{" "}
        <Link href="/events">Browse the events</Link> for examples.
      </>,
    ],
    [
      "How will I know when registration opens?",
      <>
        Follow <a href={instagram}>@cnkiit on Instagram</a> for announcements and check the event or
        recruitment page for links.
      </>,
    ],
  ];
  return (
    <section className="split block rules" data-reveal>
      <div>
        <Label>FAQ</Label>
        <h2>
          Questions<em>?</em>
        </h2>
      </div>
      <div>
        {questions.map(([title, body]) => (
          <details key={title}>
            <summary>
              {title}
              <Plus aria-hidden="true" />
            </summary>
            <p>{body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
