import "@fontsource/anton/latin.css";
import "@fontsource-variable/manrope";
import "./globals.css";
import Navbar from "@/components/Menubars/Navbar";
import Footer from "@/components/Menubars/Footer";
import { instagram, linkedin, email } from "@/components/data/chapter";

const name = "Coding Ninjas KIIT Chapter";
const url = "https://www.cnkiit.in";
const description =
  "Meet the students behind Coding Ninjas at KIIT, Bhubaneswar. Explore coding contests, workshops, project teams and recruitment.";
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
    images: ["/shinobi.webp"],
  },
  twitter: { card: "summary_large_image" },
};
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url,
  email,
  logo: url + "/logoLight.png",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
      </body>
    </html>
  );
}
