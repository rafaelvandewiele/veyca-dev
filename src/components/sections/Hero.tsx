import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { HeroPanel } from "@/components/sections/HeroPanel";
import { hero } from "@/config/site";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32 bg-grid">
      {/* Ambient top-right glow, very low opacity per design spec */}
      <div className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] glow-radial blur-3xl" aria-hidden="true" />

      <Container className="relative grid grid-cols-1 items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-brand" aria-hidden="true" />
              <span className="font-mono text-xs tracking-[0.2em] text-brand-glow uppercase">{hero.eyebrow}</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 max-w-[13ch] font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              {hero.headline}
            </h1>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Button href={hero.primaryCta.href} variant="primary">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>
          </Reveal>

          {hero.availability.enabled && (
            <Reveal delay={0.32}>
              <div className="mt-10 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 px-4 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-glow opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-glow" />
                </span>
                <span className="font-mono text-xs text-muted">{hero.availability.label}</span>
              </div>
            </Reveal>
          )}
        </div>

        <Reveal delay={0.12}>
          <div className="flex justify-center lg:justify-end">
            <HeroPanel />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
