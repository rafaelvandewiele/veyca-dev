import { clsx, type ClassValue } from "clsx";

/**
 * Tiny helper for conditionally combining Tailwind class names.
 * Usage: cn("base-class", isActive && "active-class")
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
