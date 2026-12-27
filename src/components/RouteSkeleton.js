"use client";
import { ArrowLeft, ArrowUpRight, ArrowRight, Mail, Instagram, Linkedin } from "lucide-react";
import {
  brand,
  fullName,
  copy,
  pages,
  events,
  recruitment,
  email,
  instagramHandle,
} from "@/content/site";
import { eventSlug } from "@/lib/chapter";
import { PeopleDirectory } from "@/app/members/Directory";
import ContactForm from "@/app/contact/ContactForm";
import Wordmark from "./chapter/Wordmark";
import { PageHeading } from "./chapter/Heading";
import ShinyButton from "@/components/ui/ShinyButton";
import { TacticalButton } from "@/components/ui/Buttons";

// Use the real labels, wrapping constraints, grid and roster lengths to lay
// out the placeholders. No mocked names or network requests during loading.
function Frame({ path }) {
  const page = Object.values(pages).find((item) => item.path === path);
  const album = events.find((item) => pages.events.path + "/" + eventSlug(item.name) === path);
  if (album)
    return (
      <article className="wrap page album">
        <span className="textLink">
          <ArrowLeft />
          {copy.allEvents}
        </span>
        <h1>{album.name}</h1>
        <div className="photos">
          {album.images.map((_, i) => (
            <button key={i} />
          ))}
        </div>
      </article>
    );
  if (!page || page === pages.home)
    return (
      <div className="hero">
        <h1>
          <Wordmark />
          <small>{brand.chapter}</small>
        </h1>
        <div className="landscape" />
      </div>
    );
  if (page === pages.members)
    return (
      <div className="wrap page">
        <PageHeading page={page} />
        <PeopleDirectory pending />
      </div>
    );
  if (page === pages.events)
    return (
      <div className="wrap page archive">
        <PageHeading page={page} />
        <div className="posters">
          {events.map(({ name }) => (
            <div key={name} className="poster">
              <span className="circle" />
              <h3>{name}</h3>
            </div>
          ))}
        </div>
      </div>
    );
  if (page === pages.contact)
    return (
      <div className="wrap page split contactPage">
        <div>
          <PageHeading page={page} description={copy.contact} />
          <div className="contactLinks">
            <span className="textLink">
              <Mail />
              {email}
            </span>
            <span className="textLink">
              <Instagram />@{instagramHandle}
            </span>
            <span className="textLink">
              <Linkedin />
              {fullName}
            </span>
          </div>
        </div>
        <ContactForm />
      </div>
    );
  return (
    <div className="wrap page compact">
      <div className="split">
        {page === pages.about ? (
          <>
            <PageHeading page={page} description={copy.about} />
            <div className="gallery">
              <div className="viewport">
                <div className="strip">
                  <div />
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div>
              <PageHeading page={page} description={recruitment.description} />
              <div className="actions">
                <ShinyButton
                  label={recruitment.label}
                  icon={<ArrowUpRight />}
                  cornerRadius={14}
                  fillColor="#090807"
                  accentColor="#ff5f00"
                  accentSoftColor="#ffa266"
                />
                <TacticalButton>
                  {copy.joinTeams}
                  <ArrowRight />
                </TacticalButton>
              </div>
            </div>
            <div className="joinPhoto" />
          </>
        )}
      </div>
    </div>
  );
}
export default function RouteSkeleton({ path, overlay = false }) {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className={overlay ? "skeleton pendingRoute" : "skeleton"}
    >
      <div inert aria-hidden="true">
        <Frame path={path.split(/[?#]/)[0]} />
      </div>
    </div>
  );
}
