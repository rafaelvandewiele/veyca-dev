import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Container } from "@/components/ui/Container";
import { about, seo } from "@/config/site";

// Page-specific metadata prevents this page from inheriting the homepage's sharing URL and description.
export const metadata: Metadata = {
  title: "About",
  description: `${about.role}. ${about.philosophy}`,
  alternates: { canonical: "/about" },
  // Preview metadata for LinkedIn, Facebook, and similar platforms.
  openGraph: {
    url: "/about",
    title: `About — ${seo.defaultTitle}`,
    description: `${about.role}. ${about.philosophy}`,
  },
  // Matching preview metadata for X.
  twitter: {
    card: "summary_large_image",
    title: `About — ${seo.defaultTitle}`,
    description: `${about.role}. ${about.philosophy}`,
  },
};

export default function AboutPage() {
  return (
    <>
      <Container className="pt-36 pb-2 sm:pt-40">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">VEYCA.DEV</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">About</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">The person, principles and tools behind my work.</p>
      </Container>
      <About />
      <Services />
      <TechStack />
    </>
  );
}
