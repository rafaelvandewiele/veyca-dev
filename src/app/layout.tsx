import type { Metadata } from "next";
import "./globals.css";

// ----------------------------------------------------------------------------
// FONTS
// Space Grotesk carries the display/headline personality (technical,
// geometric, a little unconventional). Inter handles body copy for
// readability. JetBrains Mono is used for eyebrows, labels and anything
// that should read as "structured data" rather than prose.
//
// Fonts are self-hosted via @fontsource (packages installed from npm) rather
// than next/font/google, so the site has zero runtime dependency on Google
// Fonts — nothing is fetched from fonts.googleapis.com at build or runtime.
// Weights loaded are the ones actually used in the UI; add more in
// package.json + the imports below if a new weight is needed.
// ----------------------------------------------------------------------------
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
import { brand, seo } from "@/config/site";

// ----------------------------------------------------------------------------
// DEFAULT SEO METADATA
// Individual pages can override any of this by exporting their own
// `metadata` object — see src/app/about/page.tsx for an example. Everything
// here is sourced from src/config/site.ts, not hard-coded.
// ----------------------------------------------------------------------------
export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: seo.defaultTitle,
    template: seo.titleTemplate,
  },
  description: seo.description,
  keywords: seo.keywords,
  authors: [{ name: brand.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: brand.url,
    siteName: brand.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: seo.defaultTitle }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [seo.ogImage],
    ...(seo.twitterHandle ? { site: seo.twitterHandle } : {}),
  },
  // Use the brand logo as the site's favicon so the logo matches the site
  // identity. The `brand.logo` path points to an image in /public and can be
  // an SVG or PNG depending on your asset. Keep the other fallbacks as-is.
  icons: {
    // Include the traditional /favicon.ico first (some browsers look for this
    // file specifically), then the brand SVG and PNG fallbacks. Also add the
    // apple-touch-icon so iOS picks up the right image.
    icon: [
      { url: "/favicon.ico" },
      { url: brand.logo, sizes: "any" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16.png", sizes: "16x16", type: "image/png" },
    ],
    // iOS / Apple touch icon
    apple: "/apple-touch-icon.png",
  },
};

// Structured data (JSON-LD) describing the brand as an Organization / Person
// hybrid so search engines can surface it correctly in rich results.
function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    url: brand.url,
    description: brand.tagline,
    image: `${brand.url}${seo.ogImage}`,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col bg-base font-body text-ink antialiased">
        <StructuredData />
        {/*
          reducedMotion="user" makes every framer-motion animation in the
          app respect prefers-reduced-motion automatically and safely: when
          it's on, animations apply their end state instantly instead of
          being skipped, so content can never get stuck invisible at its
          `initial` (e.g. opacity: 0) state. Do not replace this with manual
          `useReducedMotion()` branching in individual components — that
          pattern is prone to a hydration race that leaves content hidden.
        */}
        <MotionConfig reducedMotion="user">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
