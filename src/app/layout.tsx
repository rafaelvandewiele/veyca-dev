import type { Metadata } from "next";
import "./globals.css";

import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";

import { MotionConfig } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { about, brand, contact, seo, services, socials } from "@/config/site";

// Default metadata inherited by every page unless a page supplies a more specific value.
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  // Identifies the site and its owner to search engines and browsers.
  applicationName: brand.name,
  authors: [{ name: about.name, url: brand.url }],
  creator: about.name,
  publisher: brand.name,
  category: "technology",
  alternates: { canonical: "/" },
  // Allows indexing and enables large image previews and unrestricted snippets in Google results.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Controls the preview shown when the site is shared on LinkedIn, Facebook, and similar platforms.
  openGraph: {
    type: "website",
    locale: "en_US",
    url: brand.url,
    siteName: brand.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.defaultTitle }],
  },
  // Controls the large-image preview shown when the site is shared on X.
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [seo.ogImage],
    ...(seo.twitterHandle ? { site: seo.twitterHandle } : {}),
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: brand.logo, sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

// Provides machine-readable facts about the studio, its founder, and its website for search engines.
function StructuredData() {
  // Only publish configured social profiles; empty placeholders should not appear in schema.
  const sameAs = socials.filter((social) => social.url).map((social) => social.url);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      // The service business profile, including contact details and areas of expertise.
      {
        "@type": "ProfessionalService",
        "@id": `${brand.url}/#organization`,
        name: brand.name,
        url: brand.url,
        description: seo.description,
        image: `${brand.url}${seo.ogImage}`,
        logo: `${brand.url}${brand.logo}`,
        email: contact.email,
        telephone: contact.phone,
        areaServed: "Worldwide",
        // A crawlable contact point connects the public email and phone number to the business entity.
        contactPoint: {
          "@type": "ContactPoint",
          email: contact.email,
          telephone: contact.phone,
          contactType: "sales",
          availableLanguage: "English",
        },
        // Publishing each real service here helps machines connect Veyca with the work described on the site.
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Development services",
          itemListElement: services.map((service) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.description,
            },
          })),
        },
        sameAs,
        founder: { "@id": `${brand.url}/#person` },
        knowsAbout: services.map((service) => service.title),
      },
      // The founder profile is linked to the business profile above using stable IDs.
      {
        "@type": "Person",
        "@id": `${brand.url}/#person`,
        name: about.name,
        url: brand.url,
        image: `${brand.url}${about.image}`,
        jobTitle: about.role,
        worksFor: { "@id": `${brand.url}/#organization` },
        sameAs,
        knowsAbout: about.interests,
      },
      // The website profile connects the domain to the publishing organization.
      {
        "@type": "WebSite",
        "@id": `${brand.url}/#website`,
        name: brand.name,
        url: brand.url,
        description: seo.description,
        inLanguage: "en",
        publisher: { "@id": `${brand.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Escaping '<' prevents user-managed content from breaking out of the JSON-LD script.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-base font-body text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-lg bg-base px-4 py-3 text-sm text-ink focus:fixed focus:left-4 focus:top-4 focus:not-sr-only"
        >
          Skip to content
        </a>
        <StructuredData />
        <MotionConfig reducedMotion="user">
          <Navbar />
          <main id="main-content" className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
