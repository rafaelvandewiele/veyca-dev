import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the veyca.dev website.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Terms</h1>
      <p className="mt-4 text-sm text-muted">Last updated: 29 December 2026</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <p>
          These terms apply to your use of {brand.name}, an informational portfolio website operated by Rafael Van de
          Wiele. By using the website, you agree to these terms.
        </p>

        <section>
          <h2 className="mb-2 font-semibold text-ink">1. Website information</h2>
          <p>
            This website presents information about veyca.dev, its projects and development services. Project status,
            features and availability can change as work progresses. Website content is provided for general
            information and is not, by itself, a quote, promise of availability or offer to enter into a project
            contract.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">2. Project work</h2>
          <p>
            A project starts only after the parties agree its scope and terms separately in writing. That agreement
            will set the applicable deliverables, fees, schedule, payment arrangements, ownership or licence of work,
            support and any cancellation terms. These website terms do not replace or change a signed or otherwise
            accepted project agreement.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">3. Acceptable use</h2>
          <p>
            You may use the website lawfully and must not attempt to gain unauthorised access, disrupt its operation,
            introduce malicious code, or use it to infringe another person’s rights. We may take proportionate steps
            to protect the website and its users from misuse.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">4. Content and intellectual property</h2>
          <p>
            Unless a page or project states otherwise, the original text, visual design and branding on this website
            belong to Rafael Van de Wiele or are used with permission. You may view and share links to the website for
            personal and informational purposes. Reuse of website material for other purposes requires permission
            from the relevant rights holder.
          </p>
          <p className="mt-2">
            A project’s source code, assets and third-party materials may have separate owners and licence terms. For
            open-source projects, consult the licence in that project’s repository. Nothing in these website terms
            changes those licences or transfers rights in a client project.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">5. External websites</h2>
          <p>
            This website may link to websites and services operated by others. Those providers control their own
            content, availability and privacy practices. A link does not mean that veyca.dev endorses every statement
            or service on the linked website.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">6. Availability and responsibility</h2>
          <p>
            We work to keep the website useful and available, but temporary interruptions, errors or outdated
            information can occur. Nothing in these terms excludes or limits a right or responsibility that cannot be
            excluded or limited under applicable law. Where the law allows, responsibility is assessed in light of
            the circumstances and the loss directly caused.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">7. Privacy</h2>
          <p>
            The{" "}
            <a href="/privacy" className="text-brand-glow hover:underline">
              Privacy Policy
            </a>{" "}
            explains how personal data is handled when you use this website or contact veyca.dev.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">8. Changes to these terms</h2>
          <p>
            The current version is published on this page with its revision date. Updates apply from the date stated
            in the updated version and do not change a separate project agreement. Mandatory rights under applicable
            law continue to apply.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">9. Applicable law</h2>
          <p>
            Belgian law applies to these terms. The competent courts in Belgium may hear disputes, subject to any
            mandatory consumer-protection rules that provide otherwise.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">10. Contact</h2>
          <p>
            Questions about these terms can be sent to{" "}
            <a href={`mailto:${contact.email}`} className="text-brand-glow hover:underline">
              {contact.email}
            </a>
            . You can also call{" "}
            <a href={`tel:${contact.phone.replaceAll(" ", "")}`} className="text-brand-glow hover:underline">
              {contact.phone}
            </a>
            . Postal address: {contact.postalAddress}.
          </p>
        </section>
      </div>
    </Container>
  );
}
