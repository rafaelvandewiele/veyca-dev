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
      <Container className="pt-40 pb-6 sm:pt-48">
        {/* This page-level h1 provides a clear document outline above the timeline component. */}
        <h1 className="font-mono text-xs font-normal uppercase tracking-[0.2em] text-brand-glow">
          The veyca.dev development journey
        </h1>
      </Container>
      <Timeline />
    </>
  );
}
