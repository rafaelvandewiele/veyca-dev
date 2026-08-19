import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/config/site";

export function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative flex flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-brand/60 ${
        featured ? "sm:col-span-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes={featured ? "100vw" : "(min-width: 640px) 50vw, 100vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-base via-base/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />
        <div className="absolute inset-0 bg-brand/0 transition-colors duration-300 group-hover:bg-brand/10" />

        <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line bg-base/70 text-ink backdrop-blur-sm transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:border-brand/60">
          <ArrowUpRight size={16} aria-hidden="true" />
        </div>

        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full border border-brand/40 bg-base/70 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-brand-glow backdrop-blur-sm">
            Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-lg font-medium text-ink">{project.title}</h3>
            <span className="shrink-0 font-mono text-xs text-muted">{project.year}</span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-widest text-brand-glow">{project.category}</span>
          <span className="text-line">·</span>
          <span className="text-xs text-muted">{project.technologies.join(", ")}</span>
        </div>
      </div>
    </Link>
  );
}
