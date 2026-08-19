import { cn } from "@/lib/utils";

/**
 * Small monospace eyebrow label used at the top of every section
 * (e.g. "WHAT I DO", "SELECTED WORK"). Keeps a consistent rhythm of
 * label -> headline across the whole page.
 */
export function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <span className="h-px w-8 bg-brand" aria-hidden="true" />
      <span className="font-mono text-xs tracking-[0.2em] text-brand-glow uppercase">{children}</span>
    </div>
  );
}
