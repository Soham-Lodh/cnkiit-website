import { Instagram, Linkedin, Mail } from "lucide-react";
import { PageHeading } from "@/components/chapter/Sections";
import ContactForm from "./ContactForm";
import { email, instagram, linkedin, instagramHandle, brand, copy } from "@/content/site";
import { pageMeta } from "@/lib/chapter";

export const metadata = pageMeta(
  "Contact",
  "/contact",
  "Contact Coding Ninjas KIIT for event questions, collaborations, and membership.",
);

export default function Contact() {
  return (
    <div className="wrap page split contactPage">
      <div>
        <PageHeading label="Contact us" description={copy.contact}>
          Get in <em>touch.</em>
        </PageHeading>
        <div className="contactLinks">
          <a className="textLink" href={"mailto:" + email}>
            <Mail /> {email}
          </a>
          <a className="textLink" href={instagram}>
            <Instagram /> @{instagramHandle}
          </a>
          <a className="textLink" href={linkedin}>
            <Linkedin /> {brand.name}
          </a>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
