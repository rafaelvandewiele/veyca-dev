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

// The Dutch site is a static /nl route, so these links keep Dutch visitors
// on the translated landing page instead of sending them back to English routes.
const dutchNavigation = [
    { label: "Home", href: "/nl" },
    { label: "Over", href: "/nl#about" },
    { label: "Diensten", href: "/nl#services" },
    { label: "Projecten", href: "/nl#projects" },
    { label: "Contact", href: "/nl#contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const pathname = usePathname();
    const isDutch = pathname === "/nl" || pathname.startsWith("/nl/");
    const items = isDutch ? dutchNavigation : navigation;
    const cta = isDutch ? { label: "Neem contact op", href: "/nl#contact" } : navCta;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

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
                        className={`flex items-center justify-between transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}
                        aria-label={isDutch ? "Hoofdnavigatie" : "Primary"}
                    >
                        <Link href={isDutch ? "/nl" : "/"} className="flex items-center gap-2.5 group">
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
                            {items.map((item) => {
                                const active = item.href === (isDutch ? "/nl" : "/")
                                    ? pathname === item.href
                                    : pathname.startsWith(item.href);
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

                        <div className="hidden md:flex items-center gap-4">
                            {/* A visible reciprocal language link helps visitors and crawlers discover both versions. */}
                            <Link
                                href={isDutch ? "/" : "/nl"}
                                hrefLang={isDutch ? "en" : "nl"}
                                lang={isDutch ? "en" : "nl"}
                                className="font-mono text-xs uppercase tracking-wide text-muted transition-colors hover:text-ink"
                            >
                                {isDutch ? "EN" : "NL"}
                            </Link>
                            <Button href={cta.href} variant="primary" className="px-5 py-2.5 text-sm">
                                {cta.label}
                            </Button>
                        </div>

                        <button
                            type="button"
                            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink"
                            onClick={() => setMobileOpen((value) => !value)}
                            aria-expanded={mobileOpen}
                            aria-controls="mobile-menu"
                            aria-label={mobileOpen ? (isDutch ? "Menu sluiten" : "Close menu") : (isDutch ? "Menu openen" : "Open menu")}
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
                                {items.map((item) => (
                                    <li key={item.href}>
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="font-display text-2xl font-medium text-ink"
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                            <Link
                                href={isDutch ? "/" : "/nl"}
                                hrefLang={isDutch ? "en" : "nl"}
                                lang={isDutch ? "en" : "nl"}
                                onClick={() => setMobileOpen(false)}
                                className="font-mono text-xs uppercase tracking-wide text-muted"
                            >
                                {isDutch ? "View in English" : "Bekijk in het Nederlands"}
                            </Link>
                            <Button href={cta.href} variant="primary" onClick={() => setMobileOpen(false)} className="w-full">
                                {cta.label}
                            </Button>
                        </Container>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
