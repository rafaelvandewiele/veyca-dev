import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  alternates: { canonical: "/terms" },
};

// Placeholder — replace with real terms of service before launch.
export default function TermsPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Terms</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <p>
          This is placeholder text. Replace it with terms covering how visitors may use the {brand.name} website
          and any services offered through it.
        </p>
        <p>
          Questions can be directed to{" "}
          <a href={`mailto:${contact.email}`} className="text-brand-glow hover:underline">
            {contact.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
