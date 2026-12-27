import { pages } from "@/content/site";

import { routeMeta } from "@/lib/chapter";
import { PageHeading, JoinBanner } from "@/components/chapter/Sections";

import Directory from "./Directory";

export const metadata = routeMeta(pages.members);
export default function Members() {
  return (
    <>
      <div className="wrap page membersPage">
        <PageHeading page={pages.members} />
        <Directory />
      </div>
      <JoinBanner />
    </>
  );
}
