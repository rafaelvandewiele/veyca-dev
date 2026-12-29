import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How veyca.dev handles personal data on this website and through contact enquiries.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated: 29 December 2026</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <p>
          This policy explains how personal data is handled when you visit {brand.name} or contact veyca.dev. It
          applies to this website only; linked projects and third-party websites may have their own privacy notices.
        </p>

        <section>
          <h2 className="mb-2 font-semibold text-ink">1. Who is responsible for your data?</h2>
          <p>
            The controller is Rafael Van de Wiele, operator of {brand.name}. You can reach him at{" "}
            <a href={"mailto:" + contact.email} className="text-brand-glow hover:underline">
              {contact.email}
            </a>{" "}
            or by phone at{" "}
            <a href={"tel:" + contact.phone.replaceAll(" ", "")} className="text-brand-glow hover:underline">
              {contact.phone}
            </a>
            . Postal address: {contact.postalAddress}.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">2. What data is processed and why?</h2>
          <p>
            When you visit the website, Cloudflare, which provides hosting and website delivery, may process technical
            request information such as your IP address, requested page, date and time, browser or device details, and
            security signals. This is used to deliver the website, maintain its security and diagnose service issues.
            The legal basis is our legitimate interest in operating and protecting the website.
          </p>
          <p className="mt-2">
            The website has no account, checkout, newsletter, advertising or analytics service. It does not build
            visitor profiles or make decisions about visitors using automated processing.
          </p>
          <p className="mt-2">
            If you use the contact form, the fields you enter are your name, email address, optional company name and
            message. The form sends these details to a Cloudflare Pages Function so it can attempt to deliver your
            enquiry. Requests about possible project work are processed to take steps before entering a contract;
            other enquiries are processed on the basis of our legitimate interest in responding to messages.
          </p>
          <p className="mt-2">
            Sending an enquiry is optional. The name, email address and message fields are required for the form to
            work; the company field is optional. If you do not provide the required details, we cannot respond to the
            form enquiry. Please do not include sensitive information that is not needed to discuss your request.
          </p>
          <p className="mt-2">
            Email sent directly to {contact.email} is processed through Apple iCloud Mail. It may contain your email
            address, message content and any other details you choose to include. We use it to reply and, where
            relevant, discuss or carry out a project.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">3. Contact form status</h2>
          <p>
            Contact-form submissions are sent by a Cloudflare Pages Function to a private Cloudflare Worker and
            Cloudflare Email Service. If delivery succeeds, the message is sent to {contact.email}; the email address
            you provide is used as the reply-to address so Rafael can respond. The form does not write submissions to
            a site database. If delivery fails, the form displays an error and asks you to contact {contact.email}
            directly.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">4. Cookies and similar technologies</h2>
          <p>
            This website does not use advertising or analytics cookies and does not load an analytics service.
            Cloudflare may use technical measures needed to deliver or protect its services. Information about
            Cloudflare’s processing is available in its{" "}
            <a
              href="https://www.cloudflare.com/privacypolicy-update/"
              className="text-brand-glow hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Privacy Policy
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">5. Who may receive the data?</h2>
          <p>
            Cloudflare processes technical information to host and protect the website and processes contact-form
            submissions for email delivery through Cloudflare Email Service. Apple provides iCloud Mail for messages
            sent directly to the contact email and receives contact-form messages delivered to {contact.email}. We do
            not sell personal data. We may disclose data if legally required or to establish, exercise or defend a
            legal claim.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">6. International processing</h2>
          <p>
            Cloudflare and Apple may process or access data in countries outside the European Economic Area. Where
            applicable, international transfers rely on safeguards described by the providers, including the European
            Commission’s Standard Contractual Clauses and other valid transfer mechanisms. See{" "}
            <a
              href="https://www.cloudflare.com/cloudflare-customer-dpa/"
              className="text-brand-glow hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Cloudflare’s data processing terms
            </a>{" "}
            and{" "}
            <a
              href="https://www.apple.com/benl/legal/privacy/nl/"
              className="text-brand-glow hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              Apple’s Privacy Policy
            </a>{" "}
            for provider details and safeguards.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">7. How long is data kept?</h2>
          <p>
            Enquiries that do not become a project are kept for up to 12 months after the last substantive reply, then
            deleted. If an enquiry leads to a project, relevant correspondence and records are kept only while needed
            for that relationship and afterwards for applicable legal obligations or the establishment, exercise or
            defence of legal claims.
          </p>
          <p className="mt-2">
            The contact-form function and mailer do not write submissions to an application database. Contact
            messages that are delivered are kept in the contact inbox and follow the retention period above. Cloudflare’s
            default Pages Functions logs are available in real time and are not persistently stored; function metrics
            may be available for up to three months. Provider-side retention is also governed by the providers’ own
            terms and privacy notices.
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">8. Your rights</h2>
          <p>
            Subject to the conditions in data-protection law, you can ask for access to your personal data, correction
            or deletion, restriction of processing, and a copy of data you provided. You can object to processing based
            on legitimate interests. To exercise a right, email{" "}
            <a href={"mailto:" + contact.email} className="text-brand-glow hover:underline">
              {contact.email}
            </a>
            . We will normally respond within one month; where the law permits an extension for a complex request, we
            will tell you within that first month.
          </p>
          <p className="mt-2">
            You may also lodge a complaint with the Belgian Data Protection Authority (Gegevensbeschermingsautoriteit),
            through{" "}
            <a
              href="https://www.gegevensbeschermingsautoriteit.be/burger/acties/klacht-indienen"
              className="text-brand-glow hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              gegevensbeschermingsautoriteit.be
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="mb-2 font-semibold text-ink">9. Changes and questions</h2>
          <p>
            The revision date at the top shows when this policy was last updated. If the website’s data practices
            materially change, this page will be revised. For questions or privacy requests, contact Rafael Van de
            Wiele using the email address above.
          </p>
        </section>
      </div>
    </Container>
  );
}
