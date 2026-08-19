import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 focus-visible:outline-none disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-white hover:bg-brand-light shadow-[0_0_0_1px_rgba(94,23,235,0.4)] hover:shadow-[0_0_24px_rgba(94,23,235,0.45)]",
  secondary: "bg-transparent text-ink border border-line hover:border-brand hover:text-brand-glow",
  ghost: "bg-transparent text-muted hover:text-ink",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  ...rest
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
} & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const classes = cn(base, variants[variant], className);

  // Internal anchor links (e.g. "#projects") use a plain <a> so smooth-scroll
  // works without a client-side route change; external / page links use
  // next/link for prefetching.
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
