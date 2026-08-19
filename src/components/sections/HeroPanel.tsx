"use client";

import { motion } from "framer-motion";

// Lines shown inside the floating "build" panel — deliberately generic
// build-log phrasing rather than a literal terminal, so it reads as "veyca.dev
// builds things" without pretending to be a real shell.
const LOG_LINES = [
  { label: "site", detail: "compiling routes", status: "ok" },
  { label: "assets", detail: "optimizing images", status: "ok" },
  { label: "styles", detail: "generating tokens", status: "ok" },
  { label: "build", detail: "0 errors, 0 warnings", status: "done" },
];

/**
 * The hero's signature visual: a small floating "workspace" panel that
 * reinforces "veyca.dev builds things" without turning the whole page into
 * a literal terminal. Purple is used sparingly — one status dot, one
 * progress bar, one glow.
 */
export function HeroPanel() {
  return (
    <div className="relative">
      {/* Restrained ambient glow behind the panel */}
      <div className="absolute -inset-16 -z-10 glow-radial blur-2xl" aria-hidden="true" />

      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: -1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
        className="relative w-full max-w-md rounded-2xl border border-line bg-surface/80 backdrop-blur-sm shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
      >
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="ml-2 font-mono text-[11px] text-muted">veyca.dev — build</span>
        </div>

        <div className="p-5">
          <ul className="flex flex-col gap-3">
            {LOG_LINES.map((line, i) => (
              <motion.li
                key={line.label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.15 }}
                className="flex items-center justify-between font-mono text-xs"
              >
                <span className="text-muted">
                  <span className="text-brand-glow">{line.label}</span> · {line.detail}
                </span>
                <span
                  className={
                    line.status === "done" ? "text-brand-glow" : "h-1.5 w-1.5 rounded-full bg-brand-light"
                  }
                >
                  {line.status === "done" ? "✓" : ""}
                </span>
              </motion.li>
            ))}
          </ul>

          <div className="mt-5 h-1 w-full overflow-hidden rounded-full bg-line">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
              className="h-full rounded-full bg-gradient-to-r from-brand to-brand-glow"
            />
          </div>
        </div>
      </motion.div>

      {/* Small floating stat card, offset behind the main panel */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -bottom-6 -left-6 hidden sm:block rounded-xl border border-line bg-surface/90 backdrop-blur-sm px-4 py-3 shadow-lg"
      >
        <p className="font-mono text-[10px] uppercase tracking-widest text-muted">Status</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-brand-glow" />
          Currently building
        </p>
      </motion.div>
    </div>
  );
}
