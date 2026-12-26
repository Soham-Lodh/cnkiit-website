import { pages } from "@/content/site";

import { Suspense } from "react";
import { routeMeta } from "@/lib/chapter";
import { PageHeading, JoinBanner } from "@/components/chapter/Sections";

import Directory, { PeopleDirectory } from "./Directory";

export const metadata = routeMeta(pages.members);
export default function Members() {
  return (
    <>
      <div className="wrap page">
        <PageHeading page={pages.members} />
        <Suspense
          fallback={
            <div className="skeleton" inert aria-hidden="true">
              <PeopleDirectory pending />
            </div>
          }
        >
          <Directory />
        </Suspense>
      </div>
      <JoinBanner />
    </>
  );
}
