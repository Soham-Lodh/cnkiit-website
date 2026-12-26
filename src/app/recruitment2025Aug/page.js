import { pages } from "@/content/site";
import { redirect } from "next/navigation";

export default function Recruitment() {
  redirect(pages.join.path);
}
