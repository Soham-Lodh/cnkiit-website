export const email = "cnkiit@gmail.com";
export const instagram = "https://www.instagram.com/cnkiit/";
export const linkedin = "https://www.linkedin.com/company/coding-ninjas-kiit/";
export const navigation = [
  ["/", "Home"],
  ["/about", "About"],
  ["/events", "Events"],
  ["/members", "Members"],
  ["/contact", "Contact"],
];

export function pageMeta(title, path, description) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: title + " | Coding Ninjas KIIT Chapter",
      description,
      url: path,
      images: ["/shinobi.webp"],
    },
  };
}
