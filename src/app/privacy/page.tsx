import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
  // Keep the legal page reachable via its canonical link without competing for search-result visibility.
  title: "Privacy Policy",
  description: "Privacy Policy for veyca.dev.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Privacy Policy</h1>
      <p className="mt-4 text-sm text-muted">Last updated: {new Date().getFullYear()}</p>

      <div className="mt-10 flex flex-col gap-6 text-sm leading-relaxed text-muted">
        <p>
          At {brand.name}, we respect your privacy and are committed to protecting your personal information.
          This Privacy Policy explains how we collect, use, store, and protect your data.
        </p>

        <div>
          <h2 className="mb-2 font-medium text-ink">Information We Collect</h2>
          <p>We may collect the following information:</p>
          <ul className="mt-2 list-disc pl-5">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Project details</li>
            <li>Messages submitted through contact forms</li>
            <li>IP address</li>
            <li>Browser and device information</li>
            <li>Website usage data and analytics</li>
          </ul>
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">How We Use Your Information</h2>
          <ul className="list-disc pl-5">
            <li>Respond to inquiries</li>
            <li>Provide our services</li>
            <li>Process projects</li>
            <li>Improve website performance</li>
            <li>Communicate with clients</li>
            <li>Maintain website security</li>
            <li>Comply with legal obligations</li>
          </ul>
        </div>

        <div> 
           <h2 className="mb-2 font-medium text-ink">Cookies</h2> 
           <p> {brand.name} does not use cookies to collect or store personal information. </p> 
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">Third-Party Services</h2>
          <p>
            We may use third-party providers for services such as hosting, analytics, payments, or other tools
            required to operate our website and deliver our services.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">Data Sharing</h2>
          <p>
            We do not sell your personal information. Information may be shared with trusted service providers
            only when necessary to deliver our services or comply with legal requirements.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">Data Security</h2>
          <p>
            We implement reasonable technical and organizational measures to protect your information against
            unauthorized access, misuse, disclosure, or loss. However, no method of internet transmission is
            completely secure.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">Your Rights</h2>
          <p>
            Depending on your location, you may have the right to access, correct, delete, or request a copy of
            your personal information.
          </p>
        </div>

        <div>
          <h2 className="mb-2 font-medium text-ink">Changes to This Policy</h2>
          <p>
            We may update this Privacy Policy periodically. Any changes will be published on this page.
          </p>
        </div>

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
