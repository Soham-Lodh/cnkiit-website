"use client";
import { usePathname } from "next/navigation";
import RouteSkeleton from "@/components/RouteSkeleton";

export default function Loading() {
  const path = usePathname();
  return <RouteSkeleton path={path} />;
}
