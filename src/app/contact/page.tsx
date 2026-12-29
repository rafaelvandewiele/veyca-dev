import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Socials } from "@/components/sections/Socials";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

// Page-specific metadata prevents this page from inheriting the homepage's sharing URL and description.
export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with veyca.dev about a project, collaboration or question.",
  alternates: { canonical: "/contact" },
  // Preview metadata for LinkedIn, Facebook, and similar platforms.
  openGraph: {
    url: "/contact",
    title: `Contact — ${seo.defaultTitle}`,
    description: "Get in touch with veyca.dev about a project, collaboration or question.",
  },
  // Matching preview metadata for X.
  twitter: {
    card: "summary_large_image",
    title: `Contact — ${seo.defaultTitle}`,
    description: "Get in touch with veyca.dev about a project, collaboration or question.",
  },
};

export default function ContactPage() {
  return (
    <>
      <Container className="pt-36 pb-2 sm:pt-40">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">GET IN TOUCH</p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">Contact</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">Have a project, a collaboration idea or a question? Send a note and I’ll get back to you by email.</p>
      </Container>
      <Contact />
      <Socials />
    </>
  );
}
