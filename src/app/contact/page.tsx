import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { Socials } from "@/components/sections/Socials";
import { Container } from "@/components/ui/Container";
import { seo } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with veyca.dev about a project, collaboration or question.",
  alternates: { canonical: "/contact" },
  openGraph: { title: `Contact — ${seo.defaultTitle}` },
};

export default function ContactPage() {
  return (
    <>
      <Container className="pt-40 pb-6 sm:pt-48">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Where can I find veyca?</p>
      </Container>
      <Socials />
      <Contact />
    </>
  );
}
