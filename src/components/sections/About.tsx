import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/config/site";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <Container className="grid grid-cols-1 gap-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <Reveal>
          <div className="lg:sticky lg:top-32">
            <div className="relative aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl border border-line bg-surface">
              <Image
                src={about.image}
                alt={about.name}
                fill
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base/60 via-transparent to-transparent" />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel>About</SectionLabel>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              The person behind veyca.dev.
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-4 font-mono text-sm text-brand-glow">{about.role}</p>
          </Reveal>

          <div className="mt-8 flex flex-col gap-5">
            {about.bio.map((paragraph, i) => (
              <Reveal key={i} delay={0.18 + i * 0.06}>
                <p className="text-base leading-relaxed text-muted">{paragraph}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.4}>
            <div className="mt-8 flex flex-wrap gap-2">
              {about.interests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted"
                >
                  {interest}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.46}>
            <blockquote className="mt-10 border-l-2 border-brand pl-5 font-display text-lg italic leading-snug text-ink sm:text-xl">
              “{about.philosophy}”
            </blockquote>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
