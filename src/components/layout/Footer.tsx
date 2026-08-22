"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { brand, navigation, footer, socials, contact } from "@/config/site";
import { getIcon } from "@/lib/icons";

const dutchNavigation = [
    { label: "Home", href: "/nl" },
    { label: "Over", href: "/nl#about" },
    { label: "Diensten", href: "/nl#services" },
    { label: "Projecten", href: "/nl#projects" },
    { label: "Contact", href: "/nl#contact" },
];

export function Footer() {
    const year = new Date().getFullYear();
    const pathname = usePathname();
    const isDutch = pathname === "/nl" || pathname.startsWith("/nl/");
    const items = isDutch ? dutchNavigation : navigation;
    const activeSocials = socials.filter((social) => social.url);

    return (
        <footer className="border-t border-line bg-base-2 bg-noise">
            <Container className="py-16">
                <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
                    <div className="md:col-span-2">
                        <Link href={isDutch ? "/nl" : "/"} className="flex items-center gap-2.5">
                            <Image src={brand.logo} alt={`${brand.name} logo`} width={20} height={20} />
                            <span className="font-display text-lg font-semibold text-ink">{brand.name}</span>
                        </Link>
                        <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
                            {isDutch
                                ? "Een development studio voor websites, webapplicaties en digitale producten."
                                : footer.description}
                        </p>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                            {isDutch ? "Navigatie" : "Navigate"}
                        </h3>
                        <ul className="mt-4 flex flex-col gap-3">
                            {items.map((item) => (
                                <li key={item.href}>
                                    <Link href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                            {isDutch ? "Contact" : "Connect"}
                        </h3>
                        <ul className="mt-4 flex flex-col gap-3">
                            <li>
                                <a href={`mailto:${contact.email}`} className="text-sm text-muted transition-colors hover:text-ink">
                                    {contact.email}
                                </a>
                            </li>
                            {activeSocials.map((social) => {
                                const Icon = getIcon(social.icon);
                                return (
                                    <li key={social.name}>
                                        <a
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink"
                                        >
                                            <Icon size={14} aria-hidden="true" />
                                            {social.name}
                                        </a>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                </div>

                <div className="mt-16 flex flex-col-reverse items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
                    <p className="text-xs text-muted">
                        © {year} {brand.name}. {isDutch ? "Alle rechten voorbehouden." : "All rights reserved."}
                    </p>
                    {footer.legal.enabled && (
                        <div className="flex items-center gap-6">
                            {/* Legal pages remain English until legal text receives a reviewed Dutch translation. */}
                            <Link href={footer.legal.privacyHref} className="text-xs text-muted transition-colors hover:text-ink">
                                {isDutch ? "Privacybeleid (EN)" : "Privacy Policy"}
                            </Link>
                            <Link href={footer.legal.termsHref} className="text-xs text-muted transition-colors hover:text-ink">
                                {isDutch ? "Voorwaarden (EN)" : "Terms"}
                            </Link>
                        </div>
                    )}
                </div>
            </Container>
        </footer>
    );
}
