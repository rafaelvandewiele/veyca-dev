"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Consistent, restrained scroll-reveal used across every section so motion
 * feels intentional rather than scattered. Fades up 16px on first viewport
 * entry, then stays put — it never re-triggers on scroll-back.
 *
 * Reduced-motion handling: this relies on the app-wide
 * `<MotionConfig reducedMotion="user">` set in src/app/layout.tsx, which
 * makes framer-motion apply the *end* state instantly for anyone with
 * prefers-reduced-motion enabled, instead of skipping the animation and
 * risking content getting stuck invisible at its `initial` state.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "span";
}) {
  const Comp = motion[as];

  return (
    <Comp
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </Comp>
  );
}
