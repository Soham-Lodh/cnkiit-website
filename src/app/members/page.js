import "./books.css";
import { Suspense } from "react";
import { pageMeta } from "@/lib/chapter";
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
          Our <em>domains.</em>
        </PageHeading>
        <Suspense fallback={<LoadingMark />}>
          <Directory />
        </Suspense>
      </div>
      <JoinBanner />
    </>
  );
}
