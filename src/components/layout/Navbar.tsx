"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { brand, navigation, navCta } from "@/config/site";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

const MenuIcon = getIcon("Menu");
const CloseIcon = getIcon("X");

export function Navbar() {
  // Tracks scroll position so the bar can compact itself once the visitor
  // has scrolled past the hero — purely presentational state.
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the menu after route changes so it cannot cover the destination page.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Close the mobile menu with Escape for keyboard users.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  // Lock body scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? "bg-base/80 backdrop-blur-lg border-b border-line" : "bg-transparent border-b border-transparent"
        }`}
      >
        <Container>
          <nav
            className={`flex items-center justify-between transition-all duration-300 ${
              scrolled ? "py-3" : "py-5"
            }`}
            aria-label="Primary"
          >
            <Link href="/" className="flex items-center gap-2.5 group">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                width={22}
                height={22}
                className="transition-transform duration-300 group-hover:scale-110"
                priority
              />
              <span className="font-display text-lg font-semibold tracking-tight text-ink">{brand.name}</span>
            </Link>

            <ul className="hidden md:flex items-center gap-8">
              {navigation.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "font-mono text-xs tracking-wide uppercase transition-colors hover:text-ink",
                        active ? "text-brand-glow" : "text-muted"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="hidden md:block">
              <Button href={navCta.href} variant="primary" className="px-5 py-2.5 text-sm">
                {navCta.label}
              </Button>
            </div>

            <button
              type="button"
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
            </button>
          </nav>
        </Container>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-base border-b border-line"
          >
            <Container className="py-6 flex flex-col gap-6">
              <ul className="flex flex-col gap-4">
                {navigation.map((item) => {
                  const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "font-display text-2xl font-medium transition-colors hover:text-ink",
                          active ? "text-brand-glow" : "text-ink"
                        )}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <Button href={navCta.href} variant="primary" onClick={() => setMobileOpen(false)} className="w-full">
                {navCta.label}
              </Button>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
