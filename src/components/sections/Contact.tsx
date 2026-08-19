import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/sections/ContactForm";
import { contact } from "@/config/site";
import { Mail, MapPin, Phone } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-noise">
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 glow-radial blur-3xl" aria-hidden="true" />
      <Container className="relative grid grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <Reveal>
            <SectionLabel>Contact</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {contact.headline}
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-muted">{contact.description}</p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 flex flex-col gap-4">
              <a href={`mailto:${contact.email}`} className="flex items-center gap-3 text-sm text-ink hover:text-brand-glow">
                <Mail size={16} className="text-brand-glow" aria-hidden="true" />
                {contact.email}
              </a>

              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}
                  className="flex items-center gap-3 text-sm text-ink hover:text-brand-glow"
                >
                  <Phone size={16} className="text-brand-glow" aria-hidden="true" />
                  {contact.phone}
                </a>
              )}

              {contact.location && (
                <span className="flex items-center gap-3 text-sm text-muted">
                  <MapPin size={16} className="text-brand-glow" aria-hidden="true" />
                  {contact.location}
                </span>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-surface p-6 sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
