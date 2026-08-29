import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { brand, contact } from "@/config/site";

export const metadata: Metadata = {
    title: "Cookie Policy",
    description: `Cookie Policy for ${brand.name}.`,
    alternates: { canonical: "/cookies" },
    robots: { index: false, follow: true },
};

export default function CookiePolicyPage() {
    return (
        <Container className="max-w-3xl pt-40 pb-24 sm:pt-48 sm:pb-32">
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Cookie Policy</h1>
            <p className="mt-4 text-sm text-muted">Last updated: August 29, 2026</p>

            <div className="mt-10 flex flex-col gap-8 text-sm leading-relaxed text-muted">
                <section>
                    <h2 className="mb-2 font-medium text-ink">What cookies are</h2>
                    <p>
                        Cookies are small text files stored by your browser. They can support essential website functions,
                        remember choices, or help us understand how visitors use a website.
                    </p>
                </section>

                <section>
                    <h2 className="mb-2 font-medium text-ink">Your choices</h2>
                    <p>
                        When you first visit {brand.name}, you can accept or reject optional analytics cookies. Rejecting
                        analytics does not prevent you from using the site. You can change your choice at any time using
                        the Cookie Settings link in the footer.
                    </p>
                </section>

                <section>
                    <h2 className="mb-3 font-medium text-ink">Cookies and storage we use</h2>
                    <div className="overflow-x-auto rounded-lg border border-line">
                        <table className="w-full min-w-[620px] border-collapse text-left">
                            <thead className="bg-surface text-ink">
                                <tr>
                                    <th className="px-4 py-3 font-medium">Name</th>
                                    <th className="px-4 py-3 font-medium">Purpose</th>
                                    <th className="px-4 py-3 font-medium">Duration</th>
                                    <th className="px-4 py-3 font-medium">Type</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-t border-line">
                                    <td className="px-4 py-3 font-mono text-xs text-ink">veyca_cookie_consent</td>
                                    <td className="px-4 py-3">Remembers your analytics-cookie preference.</td>
                                    <td className="px-4 py-3">180 days</td>
                                    <td className="px-4 py-3">Essential preference</td>
                                </tr>
                                <tr className="border-t border-line">
                                    <td className="px-4 py-3 font-mono text-xs text-ink">_lfa</td>
                                    <td className="px-4 py-3">Helps Leadfeeder recognise returning visitors and analyse website use.</td>
                                    <td className="px-4 py-3">Up to 1 year</td>
                                    <td className="px-4 py-3">Optional analytics</td>
                                </tr>
                                <tr className="border-t border-line">
                                    <td className="px-4 py-3 font-mono text-xs text-ink">_lfa_consent</td>
                                    <td className="px-4 py-3">Stores consent status when Leadfeeder consent management is enabled.</td>
                                    <td className="px-4 py-3">Up to 2 years</td>
                                    <td className="px-4 py-3">Optional analytics</td>
                                </tr>
                                <tr className="border-t border-line">
                                    <td className="px-4 py-3 font-mono text-xs text-ink">_lfa_expiry</td>
                                    <td className="px-4 py-3">Leadfeeder local-storage value used to manage its visitor identifier.</td>
                                    <td className="px-4 py-3">Up to 2 years</td>
                                    <td className="px-4 py-3">Optional analytics</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <section>
                    <h2 className="mb-2 font-medium text-ink">Leadfeeder analytics</h2>
                    <p>
                        If you accept analytics cookies, we use Leadfeeder&apos;s Web Visitors Tracker to understand which
                        businesses visit our site and how the site is used. This may involve processing your IP address,
                        visitor identifier, referral or campaign information, and pages visited, visit times, and visit
                        duration. Leadfeeder processes this information on our behalf to provide its analytics service.
                    </p>
                    <p className="mt-3">
                        We do not load the Leadfeeder tracker unless you accept analytics cookies. You can withdraw consent
                        at any time through Cookie Settings; this stops future tracker loading and removes Leadfeeder storage
                        that is accessible from this site.
                    </p>
                </section>

                <section>
                    <h2 className="mb-2 font-medium text-ink">Managing cookies in your browser</h2>
                    <p>
                        You can also delete or block cookies through your browser settings. Blocking optional cookies may
                        affect our ability to understand how the site is used, but it will not affect core site content.
                    </p>
                </section>

                <section>
                    <h2 className="mb-2 font-medium text-ink">Contact</h2>
                    <p>
                        For questions about this Cookie Policy or your privacy choices, contact us at{" "}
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
