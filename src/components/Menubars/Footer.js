import Wordmark from "../chapter/Wordmark";
import Link from "@/components/ChapterLink";
import { ArrowUp, Instagram, Linkedin } from "lucide-react";
import { Brand } from "../chapter/Brand";
import { brand, pages, email, instagram, linkedin, navigation } from "@/content/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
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
