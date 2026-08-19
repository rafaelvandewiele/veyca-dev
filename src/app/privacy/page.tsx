import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy" },
};

// Placeholder legal copy — replace with a policy reviewed for your
// jurisdiction and actual data practices (contact form, analytics, etc.)
// before launch. Toggle this page's link off via `footer.legal.enabled`
// in src/config/site.ts if you'd rather hide it until then.
export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <p>
          This is placeholder text. Replace it with a privacy policy describing what data {brand.name} collects
          (for example, through the contact form), how it&apos;s used, and how visitors can request it be deleted.
        </p>
        <p>
          If you use an analytics tool or a third-party form provider, disclose that here along with links to
          their own privacy policies.
        </p>
        <p>
          Questions about this policy can be directed to{" "}
          <a href={`mailto:${contact.email}`} className="text-brand-glow hover:underline">
            {contact.email}
          </a>
          .
        </p>
      </div>
    </Container>
  );
}
