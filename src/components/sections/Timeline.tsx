import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { timeline } from "@/config/site";

export function Timeline() {
  return (
    <section id="timeline" className="relative py-24 sm:py-32 bg-base-2 border-y border-line bg-grid">
      <Container>
        <Reveal>
          <SectionLabel>My Journey</SectionLabel>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Milestones along the way.
          </h2>
        </Reveal>

        <ol className="relative mt-16 flex flex-col gap-10 sm:gap-0">
          {/* Central vertical line — hidden on mobile in favour of a simple stacked list */}
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-line sm:block" aria-hidden="true" />

          {timeline.map((entry, i) => (
            <li key={`${entry.year}-${entry.title}`} className="relative sm:py-8 sm:first:pt-0 sm:last:pb-0">
              <Reveal delay={0.06 * i}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-10">
                  <div className="relative flex shrink-0 items-center gap-4 sm:w-32">
                    <span
                      className={`relative z-10 h-4 w-4 rounded-full border-2 ${
                        entry.type === "milestone" ? "border-brand bg-brand/30" : "border-line bg-base-2"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-sm text-brand-glow">{entry.year}</span>
                  </div>

                  <div className="flex-1 rounded-xl border border-line bg-surface p-6">
                    <h3 className="font-display text-lg font-medium text-ink">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
