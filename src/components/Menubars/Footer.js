import Wordmark from "../chapter/Wordmark";
import Link from "@/components/ChapterLink";
import { ArrowRight, ArrowUpRight, Instagram, Linkedin } from "lucide-react";
import { Brand, Label } from "../chapter/Brand";
import { brand, pages, email, instagram, linkedin, navigation, copy } from "@/content/site";
import ShinyButton from "@/components/ui/ShinyButton";
import { MagneticTile, TacticalButton } from "@/components/ui/Buttons";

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
            <ShinyButton
              href={pages.join.path}
              label={pages.join.title}
              icon={<ArrowUpRight />}
              cornerRadius={14}
              fillColor="#08080a"
              accentColor="#ff5f00"
              accentSoftColor="#ffa266"
            />
            <TacticalButton href={pages.events.path}>
              {copy.allEvents} <ArrowRight />
            </TacticalButton>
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
              <MagneticTile href={instagram} external aria-label="Instagram">
                <Instagram />
              </MagneticTile>
              <MagneticTile href={linkedin} external aria-label="LinkedIn">
                <Linkedin />
              </MagneticTile>
            </div>
          </div>
        </div>
        <div className="signatureMark" aria-hidden="true">
          <Wordmark />
          <span>{brand.chapter}</span>
        </div>
        <div className="footLine">
          <span>
            © {new Date().getFullYear()} {brand.name} {brand.chapter}
          </span>
        </div>
      </div>
    </footer>
  );
}
