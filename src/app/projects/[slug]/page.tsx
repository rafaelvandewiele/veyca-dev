import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { brand, projects } from "@/config/site";

// Creates a static page for each project configured in src/config/site.ts.
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

// Gives each case study a distinct title, canonical URL, and social-sharing preview.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  const title = `${project.title} Case Study`;

  return {
    title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    // Social platforms treat a project page as an article/case study rather than the homepage.
    openGraph: {
      type: "article",
      url: `/projects/${project.slug}`,
      title,
      description: project.description,
      images: [{ url: project.image, alt: `${project.title} project preview` }],
    },
    // X receives the same project-specific text and image as other social platforms.
    twitter: {
      card: "summary_large_image",
      title,
      description: project.description,
      images: [project.image],
    },
  };
}

// Describes this individual portfolio item as structured data that search engines can understand.
function ProjectStructuredData({ project }: { project: NonNullable<ReturnType<typeof getProject>> }) {
  const projectUrl = `${brand.url}/projects/${project.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      // The case study entity gives search engines a structured summary of this work.
      {
        "@type": "CreativeWork",
        "@id": `${projectUrl}#creative-work`,
        name: project.title,
        description: project.detail.overview,
        url: projectUrl,
        image: `${brand.url}${project.image}`,
        dateCreated: project.year,
    // Declares the canonical page as the primary source for this portfolio item.
    mainEntityOfPage: `${brand.url}/projects/${project.slug}`,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${brand.url}/#website`,
    },
    creator: {
      "@type": "Organization",
      "@id": `${brand.url}/#organization`,
      name: brand.name,
      url: brand.url,
    },
    about: {
      "@type": "Thing",
      name: project.category,
    },
    inLanguage: "en",
        keywords: project.technologies.join(", "),
      },
      // Breadcrumbs make the project's place in the portfolio explicit in the page's HTML.
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: brand.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${brand.url}/projects` },
          { "@type": "ListItem", position: 3, name: project.title, item: projectUrl },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        // Safely serialize project text into a JSON-LD script tag.
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const detailRows: { label: string; value: string }[] = [
    { label: "Overview", value: project.detail.overview },
    { label: "Problem", value: project.detail.problem },
    { label: "Solution", value: project.detail.solution },
    { label: "Role", value: project.detail.role },
    { label: "Outcome", value: project.detail.outcome },
  ];

  return (
    <article className="pb-24 sm:pb-32">
      {/* Adds the case study's structured data to the rendered project page. */}
      <ProjectStructuredData project={project} />
      <Container className="pt-40 sm:pt-48">
        <Reveal>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-ink">
            <ArrowLeft size={14} aria-hidden="true" />
            All projects
          </Link>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">
                {project.category} · {project.year}
              </p>
              <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
                {project.title}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-light"
                >
                  {project.liveUrlLabel ?? "Visit site"} <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-brand"
                >
                  <Github size={14} aria-hidden="true" /> Code
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </Container>

      <Reveal delay={0.1}>
        <Container className="mt-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-line bg-surface">
            {/* Descriptive alt text gives image search and assistive technology useful context. */}
            <Image src={project.image} alt={`${project.title} project preview`} fill sizes="100vw" className="object-cover" priority />
          </div>
        </Container>
      </Reveal>

      <Container className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_0.6fr]">
        <div className="flex flex-col gap-10">
          {detailRows.map((row, index) => (
            <Reveal key={row.label} delay={0.06 * index}>
              <div>
                <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">{row.label}</h2>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">{row.value}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <li key={technology} className="rounded-full border border-line bg-base px-3.5 py-1.5 text-xs text-ink">
                  {technology}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </Container>
    </article>
  );
}
