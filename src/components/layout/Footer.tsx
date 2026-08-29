import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { CookieSettingsButton } from "@/components/privacy/CookieSettingsButton";
import { brand, navigation, footer, socials, contact } from "@/config/site";
import { getIcon } from "@/lib/icons";

export function Footer() {
  // Year is generated at build/request time rather than hard-coded, per spec.
  const year = new Date().getFullYear();
  const activeSocials = socials.filter((s) => s.url);

  return (
    <footer className="border-t border-line bg-base-2 bg-noise">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <Image src={brand.logo} alt={`${brand.name} logo`} width={20} height={20} />
              <span className="font-display text-lg font-semibold text-ink">{brand.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">{footer.description}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Navigate</h3>
            <ul className="mt-4 flex flex-col gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-muted transition-colors hover:text-ink">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Connect</h3>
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
            © {year} {brand.name}. All rights reserved.
          </p>
          {footer.legal.enabled && (
            <div className="flex items-center gap-6">
              <Link href={footer.legal.privacyHref} className="text-xs text-muted transition-colors hover:text-ink">
                Privacy Policy
              </Link>
              <Link href="/cookies" className="text-xs text-muted transition-colors hover:text-ink">
                Cookie Policy
              </Link>
              <CookieSettingsButton />
              <Link href={footer.legal.termsHref} className="text-xs text-muted transition-colors hover:text-ink">
                Terms
              </Link>
            </div>
          )}
        </div>
      </Container>
    </footer>
  );
}
