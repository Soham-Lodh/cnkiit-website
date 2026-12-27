import { Instagram, Linkedin, Mail } from "lucide-react";
import { PageHeading } from "@/components/chapter/Sections";
import ContactForm from "./ContactForm";
import { pages, email, instagram, linkedin, instagramHandle, fullName, copy } from "@/content/site";
import { routeMeta } from "@/lib/chapter";

export const metadata = routeMeta(pages.contact);

export default function Contact() {
  return (
    <div className="wrap page split contactPage">
      <div>
        <PageHeading page={pages.contact} description={copy.contact} />
        <div className="contactLinks">
          <a className="textLink" href={"mailto:" + email}>
            <Mail /> {email}
          </a>
          <a className="textLink" href={instagram}>
            <Instagram /> @{instagramHandle}
          </a>
          <a className="textLink" href={linkedin}>
            <Linkedin /> {fullName}
          </a>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
