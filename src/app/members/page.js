import { Suspense } from "react";
import { pageMeta } from "@/components/data/chapter";
import { PageHeading, JoinBanner } from "@/components/chapter/Sections";
import { LoadingMark } from "@/components/chapter/Brand";
import Directory from "./Directory";

export const metadata = pageMeta(
  "Members",
  "/members",
  "Find Coding Ninjas KIIT members by name, domain, and year.",
);
export default function Members() {
  return (
    <>
      <div className="wrap page">
        <PageHeading label="Member directory">
          Our <em>ninjas.</em>
        </PageHeading>
        <Suspense fallback={<LoadingMark />}>
          <Directory />
        </Suspense>
      </div>
      <JoinBanner />
    </>
  );
}
