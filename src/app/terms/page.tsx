import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  // Keep the legal page reachable via its canonical link without competing for search-result visibility.
  title: "Terms",
  description: "Terms of Service for veyca.dev.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Terms</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <section>
          <h2 className="mb-2 font-semibold text-ink">1. Acceptance of These Terms</h2>
          <p>
            By accessing or using the {brand.name} website, you agree to these Terms of Service. If you do not agree
            with these terms, you should not use this website or any services offered through it.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">2. Services</h2>
          <p>
            {brand.name} provides website development, web application development, software solutions, design
            services, and related digital services. We reserve the right to modify, suspend, or discontinue any part of
            our services at any time.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">3. Quotes, Pricing, and Payments</h2>
          <p>
            All project estimates are provided for informational purposes only. Final pricing may vary depending on
            project requirements, requested features, third-party integrations, design complexity, and changes made
            during development.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">4. Client Responsibilities</h2>
          <p>
            Clients are responsible for providing accurate project requirements, content, feedback, approvals, and any
            necessary access required to complete a project. Delays in providing required information may affect project
            timelines.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">5. Intellectual Property</h2>
          <p>
            Unless otherwise agreed in writing, clients retain ownership of their content, while {brand.name} retains
            ownership of proprietary tools, frameworks, templates, and development methods. Completed projects become
            the client's property after all invoices have been paid in full.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">6. Prohibited Use</h2>
          <p>
            You agree not to use this website for illegal purposes, upload malicious software, attempt unauthorized
            access, interfere with website operations, or infringe on intellectual property rights.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">7. Third-Party Services</h2>
          <p>
            Projects may include third-party services such as hosting providers, payment processors, analytics tools,
            or external APIs. {brand.name} is not responsible for the availability or policies of third-party services.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">8. Disclaimer</h2>
          <p>
            Services are provided on an &quot;as is&quot; and &quot;as available&quot; basis. We do not guarantee
            uninterrupted operation, complete error-free functionality, or compatibility with every device or platform.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">9. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {brand.name} will not be liable for indirect damages, lost profits,
            data loss, business interruption, or consequential damages resulting from the use of our services or this
            website.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">10. Changes to These Terms</h2>
          <p>
            We may update these terms at any time. Updated versions will be published on this page and become effective
            immediately upon publication.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">11. Contact</h2>
          <p>
            Questions can be directed to{" "}
            <a href={`mailto:${contact.email}`} className="text-brand-glow hover:underline">
              {contact.email}
            </a>
            .
          </p>
        </section>
      </div>
    </Container>
  );
}
