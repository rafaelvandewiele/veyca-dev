import type { Metadata } from "next";
import { Timeline } from "@/components/sections/Timeline";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

// Page-specific metadata prevents this page from inheriting the homepage's sharing URL and description.
export const metadata: Metadata = {
  title: "Timeline",
  description: "Milestones and projects that mark the development of veyca.dev.",
  alternates: { canonical: "/timeline" },
  // Preview metadata for LinkedIn, Facebook, and similar platforms.
  openGraph: {
    url: "/timeline",
    title: `Timeline — ${seo.defaultTitle}`,
    description: "Milestones and projects that mark the development of veyca.dev.",
  },
  // Matching preview metadata for X.
  twitter: {
    card: "summary_large_image",
    title: `Timeline — ${seo.defaultTitle}`,
    description: "Milestones and projects that mark the development of veyca.dev.",
  },
};

export default function TimelinePage() {
  return (
    <>
      <Container className="pt-36 pb-8 sm:pt-40 sm:pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">VEYCA.DEV</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">My journey</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">Projects and milestones that have shaped the work so far.</p>
      </Container>
      <Timeline />
    </>
  );
}
