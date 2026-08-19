import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/ProjectsGrid";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected work from veyca.dev — websites, web applications and digital products.",
  alternates: { canonical: "/projects" },
  openGraph: { title: `Projects — ${seo.defaultTitle}` },
};

export default function ProjectsPage() {
  return (
    <>
      <Container className="pt-40 pb-6 sm:pt-48">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">What has veyca built?</p>
      </Container>
      <ProjectsGrid />
    </>
  );
}
