import { brand, events } from "@/content/site";
import { eventSlug } from "@/lib/chapter";

export default function sitemap() {
  const baseUrl = brand.url;

  return [
    { url: `${baseUrl}/join`, changeFrequency: "monthly", priority: 0.8 },
    ...events.map(({ title }) => ({
      url: `${baseUrl}/events/${eventSlug(title)}`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/members`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/events`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
  ];
}
