import { brand, events, pages } from "@/content/site";
import { eventSlug } from "@/lib/chapter";

export default function sitemap() {
  const baseUrl = brand.url;
  const lastModified = new Date();

  return [
    ...Object.values(pages).map(({ path }) => ({
      url: baseUrl + (path === "/" ? "" : path),
      lastModified,
      changeFrequency: "weekly",
      priority: path === "/" ? 1 : 0.8,
    })),
    ...events.map(({ name }) => ({
      url: baseUrl + pages.events.path + "/" + eventSlug(name),
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
