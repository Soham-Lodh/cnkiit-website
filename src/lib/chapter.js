import { brand, fullName } from "@/content/site";
export function eventSlug(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}
export function pageMeta(title, path, description, image = brand.ninja) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " | " + fullName,
      description,
      url: path,
      siteName: fullName,
      locale: "en_IN",
      type: "website",
      images: [{ url: image, alt: title + " — " + fullName }],
    },
    twitter: {
      card: "summary_large_image",
      title: title + " | " + fullName,
      description,
      images: [image],
    },
  };
}

export function routeMeta({ title, path, description }) {
  return pageMeta(title, path, description);
}
