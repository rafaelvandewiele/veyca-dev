import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { TechStack } from "@/components/sections/TechStack";
import { Container } from "@/components/ui/Container";
import { about, seo } from "@/config/site";

export const metadata: Metadata = {
  title: "About",
  description: `${about.role}. ${about.philosophy}`,
  alternates: { canonical: "/about" },
  openGraph: { title: `About — ${seo.defaultTitle}`, description: about.philosophy },
};

export default function AboutPage() {
  return (
    <>
      <Container className="pt-40 pb-6 sm:pt-48">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Who is veyca?</p>
      </Container>
      <About />
      <Services />
      <TechStack />
    </>
  );
}
