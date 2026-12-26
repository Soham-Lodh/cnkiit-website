import Link from "next/link";
import { ArrowUp, Instagram, Linkedin } from "lucide-react";
import { Brand } from "../chapter/Brand";
import { email, instagram, linkedin, navigation } from "../data/chapter";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="footLinks">
          <div>
            <Brand />
            <p>
              KIIT University
              <br />
              Bhubaneswar, Odisha, India
            </p>
          </div>
          <nav aria-label="Footer">
            {navigation.slice(1).map(([href, title]) => (
              <Link key={href} href={href}>
                {title}
              </Link>
            ))}
            <Link href="/join">Join us</Link>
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
        <div className="footLine">
          <span>© {new Date().getFullYear()} Coding Ninjas KIIT Chapter</span>
          <details>
            <summary>Site credits</summary>
            <p>
              Soumyadip Maity, Ayush, Rupali Pasa, Sanskar Singh, Eshita Kapat, Anusuya Srivastava, Rahul
              Ghosh and Arpita Aparna Sahay
            </p>
          </details>
          <a className="circle" aria-label="Back to top" href="#top">
            <ArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
