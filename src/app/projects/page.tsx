import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

// Page-specific metadata prevents this page from inheriting the homepage's sharing URL and description.
export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work from veyca.dev — websites, web applications and digital products.",
  alternates: { canonical: "/projects" },
  // Preview metadata for LinkedIn, Facebook, and similar platforms.
  openGraph: {
    url: "/projects",
    title: `Projects — ${seo.defaultTitle}`,
    description: "Selected work from veyca.dev — websites, web applications and digital products.",
  },
  // Matching preview metadata for X.
  twitter: {
    card: "summary_large_image",
    title: `Projects — ${seo.defaultTitle}`,
    description: "Selected work from veyca.dev — websites, web applications and digital products.",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <Container className="pt-36 pb-2 sm:pt-40">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">SELECTED WORK</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Projects</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">Websites, applications and independent products, with the thinking and work behind each one.</p>
      </Container>
      <ProjectsGrid showHeading={false} />
    </>
  );
}
