import Wordmark from "../chapter/Wordmark";
import Link from "@/components/ChapterLink";
import { ArrowRight, ArrowUp, ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { Brand, Label } from "../chapter/Brand";
import { brand, pages, email, instagram, linkedin, navigation, copy } from "@/content/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footCta">
          <div>
            <Label>Next step</Label>
            <h2>
              Build your next <em>move.</em>
            </h2>
          </div>
          <div className="actions">
            <Link className="btn primary" href={pages.join.path}>
              {pages.join.title} <ArrowUpRight />
            </Link>
            <Link className="btn" href={pages.events.path}>
              {copy.allEvents} <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="footLinks">
          <div>
            <Brand />
            <p>
              {brand.campus}
              <br />
              {brand.location}
            </p>
          </div>
          <nav aria-label="Footer">
            {navigation.slice(1).map(([href, title]) => (
              <Link key={href} href={href}>
                {title}
              </Link>
            ))}
            <Link href={pages.join.path}>{pages.join.title}</Link>
          </nav>
          <div>
            <a href={"mailto:" + email}>{email}</a>
            <div className="actions">
              <a className="circle" href={instagram} aria-label="Instagram">
                <Instagram />
              </a>
              <a className="circle" href={linkedin} aria-label="LinkedIn">
                <Linkedin />
              </a>
            </div>
          </div>
        </div>
        <Wordmark />
        <div className="footLine">
          <span>
            © {new Date().getFullYear()} {brand.name} {brand.chapter}
          </span>
          <a className="circle" aria-label="Back to top" href="#top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
