import type { Metadata } from "next";
import { Timeline } from "@/components/sections/Timeline";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

export const metadata: Metadata = {
  title: "Timeline",
  description: "Milestones and projects that mark the development of veyca.dev.",
  alternates: { canonical: "/timeline" },
  openGraph: { title: `Timeline — ${seo.defaultTitle}` },
};

export default function TimelinePage() {
  return (
    <>
      <Container className="pt-40 pb-6 sm:pt-48">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">How has the journey developed?</p>
      </Container>
      <Timeline />
    </>
  );
}
