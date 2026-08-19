import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { socials } from "@/config/site";
import { getIcon } from "@/lib/icons";
import { ArrowUpRight } from "lucide-react";

export function Socials() {
  // Only platforms with a real URL configured are rendered.
  const active = socials.filter((s) => s.url);
  if (active.length === 0) return null;

  return (
    <section id="socials" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionLabel>Find Me Online</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Follow along or reach out directly.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {active.map((social, i) => {
            const Icon = getIcon(social.icon);
            return (
              <Reveal key={social.name} delay={0.06 * i}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-line bg-surface px-6 py-5 transition-colors duration-200 hover:border-brand/60"
                >
                  <span className="flex items-center gap-3">
                    <Icon size={18} className="text-brand-glow" aria-hidden="true" />
                    <span className="text-sm text-ink">{social.name}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-glow"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
