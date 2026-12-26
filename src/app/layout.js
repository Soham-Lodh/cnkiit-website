import "./members/books.css";
import "@fontsource/anton/latin.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/Menubars/Navbar";
import Footer from "@/components/Menubars/Footer";
import { instagram, linkedin, email, fullName as name, brand } from "@/content/site";
import Trail from "@/components/Trail";
const { url, description } = brand;
export const metadata = {
  metadataBase: new URL(url),
  title: { default: name, template: "%s | " + name },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: name,
    title: name,
    url,
    description,
    images: [brand.ninja],
  },
  twitter: { card: "summary_large_image" },
};
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url,
  email,
  logo: url + brand.logo,
  sameAs: [instagram, linkedin],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Trail />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
