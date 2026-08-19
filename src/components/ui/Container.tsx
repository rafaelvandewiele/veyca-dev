import { cn } from "@/lib/utils";

/**
 * Centralises the page's max-width and horizontal padding so every section
 * lines up on the same grid. Change the values here to adjust the site's
 * content width globally.
 */
export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn("mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12", className)}>{children}</div>;
}
