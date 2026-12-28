import "./members/books.css";
import "./globals.css";
import StructuredData from "@/components/chapter/StructuredData";
import Navbar from "@/components/Menubars/Navbar";
import Footer from "@/components/Menubars/Footer";
import { instagram, linkedin, email, fullName as name, brand } from "@/content/site";
import Trail from "@/components/Trail";
import SiteIntro from "@/components/SiteIntro";
import ScrollProgress from "@/components/ScrollProgress";
import SiteFx from "@/components/SiteFx";
import MotionProvider from "@/components/ui/MotionProvider";
const { url, description } = brand;
const ogImage = {
  url: brand.ninja,
  width: 1774,
  height: 887,
  alt: name + " — ninja artwork",
};
export const metadata = {
  metadataBase: new URL(url),
  title: { default: name, template: "%s | " + name },
  description,
  applicationName: name,
  keywords: [
    "Coding Ninjas KIIT Chapter",
    "KIIT tech community",
    "KIIT University",
    "Bhubaneswar coding club",
    "student developer community",
    "hackathons KIIT",
    "coding contests Odisha",
  ],
  authors: [{ name, url }],
  creator: name,
  publisher: name,
  category: "education",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: name,
    locale: "en_IN",
    title: name,
    url,
    description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: name,
    description,
    images: [brand.ninja],
  },
  formatDetection: { email: false, address: false, telephone: false },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050505",
  colorScheme: "dark",
};
const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "EducationalOrganization"],
      "@id": url + "/#organization",
      name,

      url,
      email,
      description,
      logo: { "@type": "ImageObject", url: url + brand.logo },
      image: url + brand.ninja,
      sameAs: [instagram, linkedin],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bhubaneswar",
        addressRegion: "Odisha",
        addressCountry: "IN",
      },
      areaServed: "KIIT University",
    },
    {
      "@type": "WebSite",
      "@id": url + "/#website",
      name,
      url,
      inLanguage: "en-IN",
      publisher: { "@id": url + "/#organization" },
    },
  ],
};
export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/fonts/manrope-latin-variable.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/anton-latin-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body id="top">
        <MotionProvider>
          <SiteIntro />
          <ScrollProgress />

          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <Trail />
          <SiteFx />
        </MotionProvider>
        <StructuredData data={organization} />
      </body>
    </html>
  );
}
