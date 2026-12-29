import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/config/site";

export function HeroPanel() {
  const featured = projects.find((project) => project.slug === "swatchwell");
  const supporting = projects.filter((project) => ["kerpini", "submoss"].includes(project.slug));

  if (!featured) return null;

  return (
    <div className="relative w-full max-w-[28rem]">
      <div className="pointer-events-none absolute -inset-12 -z-10 glow-radial blur-3xl" aria-hidden="true" />

      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-[0_24px_70px_-28px_rgba(0,0,0,0.8)]">
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brand-glow">Selected work</p>
            <p className="mt-1 text-sm text-muted">Products, tools and websites</p>
          </div>
          <span className="rounded-full border border-line bg-base px-3 py-1 font-mono text-[10px] text-muted">2026</span>
        </div>

        <Link href={`/projects/${featured.slug}`} className="group block p-5 pb-0">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-base">
            <Image
              src={featured.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 28rem, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-base/90 via-transparent to-transparent" aria-hidden="true" />
            <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-base/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink backdrop-blur-sm">
              Featured project
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 py-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-ink">{featured.title}</h2>
              <p className="mt-1 max-w-sm text-sm leading-relaxed text-muted">{featured.description}</p>
            </div>
            <ArrowUpRight size={18} className="mt-1 shrink-0 text-brand-glow transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </div>
        </Link>

        {supporting.length > 0 && (
          <ul className="border-t border-line px-5">
            {supporting.map((project) => (
              <li key={project.slug} className="border-b border-line last:border-b-0">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex items-center gap-3 py-3.5"
                >
                  <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-line bg-base">
                    <Image src={project.image} alt="" fill sizes="64px" className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-sm font-medium text-ink">{project.title}</span>
                    <span className="mt-0.5 block truncate text-xs text-muted">{project.category}</span>
                  </span>
                  <ArrowUpRight size={15} className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-glow" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
