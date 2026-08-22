import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { brand, contact, projects } from "@/config/site";

// This page is deliberately a separate Dutch URL. Search engines can index it
// independently while the English homepage remains the canonical English version.
export const metadata: Metadata = {
    title: "Webdevelopmentstudio voor websites en apps",
    description:
        "Veyca is een development studio die moderne websites, webapplicaties en digitale producten bouwt met doordachte techniek en design.",
    alternates: {
        canonical: "/nl",
        languages: {
            en: "/",
            nl: "/nl",
            "x-default": "/",
        },
    },
    openGraph: {
        url: "/nl",
        locale: "nl_BE",
        alternateLocale: "en_US",
        title: "Veyca — Webdevelopmentstudio voor websites en apps",
        description:
            "Veyca bouwt moderne websites, webapplicaties en digitale producten met doordachte techniek en design.",
    },
    twitter: {
        card: "summary_large_image",
        title: "Veyca — Webdevelopmentstudio voor websites en apps",
        description:
            "Veyca bouwt moderne websites, webapplicaties en digitale producten met doordachte techniek en design.",
    },
};

const services = [
    {
        title: "Webontwikkeling",
        description: "Moderne, responsieve websites die zijn gebouwd voor prestaties, gebruiksgemak en conversie.",
    },
    {
        title: "Webapplicaties",
        description: "Maatwerk webapplicaties en interactieve digitale producten, van idee tot oplevering.",
    },
    {
        title: "AI & automatisering",
        description: "AI-tools en automatiseringen die repetitief werk uit je workflow halen.",
    },
    {
        title: "Digitale ervaringen",
        description: "Maatwerk digitale ervaringen waarin doordacht design en solide techniek samenkomen.",
    },
];

const dutchProjectDescriptions: Record<string, string> = {
    "veyca-dev": "Het ontwerp en de bouw van deze persoonlijke merk- en portfoliosite.",
    deeplens: "Een opensourcetool die analyseert of een afbeelding of video door een mens of AI is gemaakt.",
};

// Page-level schema gives crawlers an explicit Dutch language signal in addition
// to the reciprocal hreflang metadata above.
const dutchPageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${brand.url}/nl/#webpage`,
    url: `${brand.url}/nl`,
    name: "Veyca — Webdevelopmentstudio voor websites en apps",
    description:
        "Veyca is een development studio die moderne websites, webapplicaties en digitale producten bouwt.",
    inLanguage: "nl-BE",
    isPartOf: { "@id": `${brand.url}/#website` },
};

export default function DutchHomePage() {
    return (
        // The document root remains English for the default site; this marks all
        // translated Dutch content correctly for browsers and assistive technology.
        <div lang="nl">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(dutchPageStructuredData).replace(/</g, "\\u003c") }}
            />
            <section id="home" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32 bg-grid">
                <div className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] glow-radial blur-3xl" aria-hidden="true" />
                <Container className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
                    <div>
                        <p className="font-mono text-xs tracking-[0.2em] text-brand-glow uppercase">VEYCA.DEV · NEDERLANDS</p>
                        <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
                            Digitale ervaringen die echt werken.
                        </h1>
                        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
                            Veyca is een development studio voor moderne websites, webapplicaties en digitale producten — met
                            heldere techniek en doordacht design.
                        </p>
                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <Button href="#projects" variant="primary">Bekijk projecten</Button>
                            <Button href="#contact" variant="secondary">Neem contact op</Button>
                        </div>
                    </div>
                    <aside className="rounded-2xl border border-line bg-surface p-6 sm:p-8" aria-label="Veyca in het kort">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Beschikbaar voor geselecteerde projecten</p>
                        <p className="mt-5 text-lg leading-relaxed text-ink">
                            Websites en tools die snel, helder en gebouwd voor de lange termijn zijn.
                        </p>
                    </aside>
                </Container>
            </section>

            <section id="about" className="border-y border-line bg-base-2 py-24 sm:py-32">
                <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Over Veyca</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                            De persoon achter veyca.dev.
                        </h2>
                    </div>
                    <div className="space-y-5 text-base leading-relaxed text-muted">
                        <p>
                            Ik ben Rafael, de developer achter veyca.dev — een kleine studio die websites, webapplicaties en
                            digitale producten bouwt die snel, doordacht en duurzaam zijn.
                        </p>
                        <p>
                            Mijn aanpak is eenvoudig: een heldere structuur, schone code en ontwerpkeuzes die mensen helpen,
                            niet alleen een demo mooier maken.
                        </p>
                        <p className="border-l-2 border-brand pl-5 font-display text-lg italic text-ink">
                            “Goede software is eenvoudig in gebruik en eerlijk over wat ze doet.”
                        </p>
                    </div>
                </Container>
            </section>

            <section id="services" className="py-24 sm:py-32">
                <Container>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Wat ik doe</p>
                    <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                        Diensten rond echte productnoden.
                    </h2>
                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {services.map((service) => (
                            <article key={service.title} className="rounded-2xl border border-line bg-surface p-7">
                                <h3 className="font-display text-lg font-medium text-ink">{service.title}</h3>
                                <p className="mt-2.5 text-sm leading-relaxed text-muted">{service.description}</p>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section id="projects" className="border-y border-line bg-base-2 py-24 sm:py-32">
                <Container>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Geselecteerd werk</p>
                    <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                        Projecten van veyca.dev.
                    </h2>
                    <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {projects.map((project) => (
                            <article key={project.slug} className="overflow-hidden rounded-2xl border border-line bg-surface">
                                <div className="relative aspect-[16/9]">
                                    <Image
                                        src={project.image}
                                        alt={`Voorbeeld van het project ${project.title}`}
                                        fill
                                        sizes="(min-width: 640px) 50vw, 100vw"
                                        className="object-cover"
                                    />
                                </div>
                                <div className="p-6">
                                    <p className="font-mono text-xs text-brand-glow">{project.category} · {project.year}</p>
                                    <h3 className="mt-3 font-display text-xl font-medium text-ink">{project.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-muted">
                                        {dutchProjectDescriptions[project.slug] ?? project.description}
                                    </p>
                                    <Link
                                        href={`/projects/${project.slug}`}
                                        className="mt-5 inline-flex items-center gap-2 text-sm text-ink transition-colors hover:text-brand-glow"
                                    >
                                        Bekijk case study in het Engels <ArrowUpRight size={14} aria-hidden="true" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </Container>
            </section>

            <section id="contact" className="relative py-24 sm:py-32 bg-noise">
                <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
                    <div>
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-glow">Contact</p>
                        <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                            Heb je een project in gedachten?
                        </h2>
                        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
                            Laten we iets bouwen waar mensen over willen praten.
                        </p>
                    </div>
                    <div className="flex flex-col gap-3 text-sm">
                        <a href={`mailto:${contact.email}`} className="inline-flex items-center gap-3 text-ink hover:text-brand-glow">
                            <Mail size={16} className="text-brand-glow" aria-hidden="true" />
                            {contact.email}
                        </a>
                        <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-3 text-ink hover:text-brand-glow">
                            <Phone size={16} className="text-brand-glow" aria-hidden="true" />
                            {contact.phone}
                        </a>
                    </div>
                </Container>
            </section>
        </div>
    );
}
