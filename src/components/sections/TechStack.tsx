import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { technologies } from "@/config/site";
import { getIcon } from "@/lib/icons";

export function TechStack() {
  return (
    <section id="stack" className="relative py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionLabel>Tools I Work With</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            A focused, modern stack.
          </h2>
        </Reveal>

        <Reveal delay={0.16}>
          <ul className="mt-12 flex flex-wrap gap-3">
            {technologies.map((tech) => {
              const Icon = getIcon(tech.icon);
              const content = (
                <>
                  <Icon size={16} className="text-brand-glow" aria-hidden="true" />
                  <span className="text-sm text-ink">{tech.name}</span>
                </>
              );
              return (
                <li key={tech.name}>
                  {tech.url ? (
                    <a
                      href={tech.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 transition-colors duration-200 hover:border-brand/60"
                    >
                      {content}
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5">
                      {content}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
