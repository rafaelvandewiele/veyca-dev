import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { timeline } from "@/config/site";

export function Timeline() {
  return (
    <section id="timeline" className="relative border-y border-line bg-base-2 bg-grid py-12 sm:py-16">
      <Container>
        <div className="relative">
          <div className="absolute left-[7px] top-2 hidden h-[calc(100%-1rem)] w-px bg-line sm:block" aria-hidden="true" />
          <ol className="relative flex flex-col gap-8 sm:gap-0">
            {timeline.map((entry, i) => (
              <li key={`${entry.year}-${entry.title}`} className="relative sm:py-6 sm:first:pt-0 sm:last:pb-0">
                <Reveal delay={0.04 * i}>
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
                      <h2 className="font-display text-lg font-medium text-ink">{entry.title}</h2>
                      <p className="mt-2 text-sm leading-relaxed text-muted">{entry.description}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
