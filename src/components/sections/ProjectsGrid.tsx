import { Container } from "@/components/ui/Container";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects as allProjects, type Project } from "@/config/site";

export function ProjectsGrid({
  projects = allProjects,
  showHeading = true,
  showViewAll = false,
}: {
  projects?: Project[];
  showHeading?: boolean;
  showViewAll?: boolean;
}) {
  return (
    <section id="projects" className={`relative ${showHeading ? "py-24 sm:py-32" : "pt-8 pb-24 sm:pt-12 sm:pb-32"}`}>
      <Container>
        {showHeading && (
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <Reveal>
                <SectionLabel>Selected Work</SectionLabel>
              </Reveal>
              <Reveal delay={0.08}>
                <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  Products, tools and websites I’ve built.
                </h2>
              </Reveal>
            </div>
            {showViewAll && (
              <Reveal delay={0.12}>
                <Button href="/projects" variant="secondary">
                  View all projects
                </Button>
              </Reveal>
            )}
          </div>
        )}

        <div className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${showHeading ? "mt-14" : ""}`}>
          {projects.map((project, i) => (
            <Reveal key={project.slug} delay={0.06 * i} className={project.featured ? "sm:col-span-2" : ""}>
              <ProjectCard project={project} featured={project.featured} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
