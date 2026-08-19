import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/config/site";
import { getIcon } from "@/lib/icons";

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-base-2 border-y border-line">
      <Container>
        <Reveal>
          <SectionLabel>What I Do</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Services built around real product needs.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = getIcon(service.icon);
            return (
              <Reveal key={service.title} delay={0.1 + i * 0.06}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-line bg-surface p-7 transition-colors duration-300 hover:border-brand/60">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand/0 blur-2xl transition-colors duration-300 group-hover:bg-brand/20" />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-base text-brand-glow">
                    <Icon size={20} aria-hidden="true" />
                  </div>
                  <h3 className="relative mt-5 font-display text-lg font-medium text-ink">{service.title}</h3>
                  <p className="relative mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
