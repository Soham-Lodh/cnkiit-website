"use client";
import Link, { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";
import { useEffect } from "react";
import RouteSkeleton from "./RouteSkeleton";

function Pending({ path }) {
  const { pending } = useLinkStatus();
  useEffect(() => {
    if (!pending) return;
    document.body.dataset.routing = "true";
    return () => {
      delete document.body.dataset.routing;
    };
  }, [pending]);
  return pending ? createPortal(<RouteSkeleton path={path} overlay />, document.body) : null;
}
export default function ChapterLink({ href, children, ...props }) {
  return (
    <Link {...props} href={href}>
      {children}
      <Pending path={href} />
    </Link>
  );
}
