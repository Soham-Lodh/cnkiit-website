import { Instagram, Linkedin, Mail } from "lucide-react";
import { PageHeading } from "@/components/chapter/Sections";
import ContactForm from "./ContactForm";
import { email, instagram, linkedin, pageMeta } from "@/components/data/chapter";

export const metadata = pageMeta(
  "Contact",
  "/contact",
  "Contact Coding Ninjas KIIT for event questions, collaborations, and membership.",
);

export default function Contact() {
  return (
    <div className="wrap page split contactPage">
      <div>
        <PageHeading
          label="Contact us"
          description="Have a question about recruitment, an idea for a workshop, or a collaboration in mind? Reach the chapter team here."
        >
          Get in <em>touch.</em>
        </PageHeading>
        <div className="contactLinks">
          <a className="textLink" href={"mailto:" + email}>
            <Mail /> {email}
          </a>
          <a className="textLink" href={instagram}>
            <Instagram /> @cnkiit
          </a>
          <a className="textLink" href={linkedin}>
            <Linkedin /> Coding Ninjas KIIT
          </a>
        </div>
      </div>
      <ContactForm />
    </div>
  );
}
