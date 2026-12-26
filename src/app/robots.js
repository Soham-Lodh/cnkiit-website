import { brand } from "@/content/site";
export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/private/",
    },
    sitemap: brand.url + "/sitemap.xml",
  };
}
